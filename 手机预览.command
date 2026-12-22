#!/usr/bin/python3
"""为同一局域网的手机预览账单。仅提供封面、报告构建文件及独立的加载动效提案。"""
import errno
import http.client
import ipaddress
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
PAGE = ROOT / 'index.html'
QR = ROOT / '手机预览二维码.png'
PORT = 2026

def local_address():
    route = subprocess.run(['/sbin/route', '-n', 'get', 'default'], capture_output=True, text=True)
    default = re.findall(r'interface:\s*(en\d+)', route.stdout)
    lans = re.findall(r'\ben\d+\b', subprocess.check_output(['/sbin/ifconfig', '-l'], text=True))
    for nic in dict.fromkeys(default + lans):
        address = subprocess.run(['/usr/sbin/ipconfig', 'getifaddr', nic], capture_output=True, text=True).stdout.strip()
        if address and any(ipaddress.IPv4Address(address) in ipaddress.ip_network(n)
                           for n in ('10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16')):
            return address
    sys.exit('请先把电脑和手机连到同一个局域网，再启动预览。')


def generate_qr(url):
    # 使用 macOS 本地框架生成并回读校验，不调用在线服务。
    swift = r"""
import Foundation
import CoreImage
import ImageIO
let message = CommandLine.arguments[1]
let file = URL(fileURLWithPath: CommandLine.arguments[2])
guard let code = CIFilter(name: "CIQRCodeGenerator", parameters: ["inputMessage": Data(message.utf8), "inputCorrectionLevel":"M"])?.outputImage else { exit(1) }
let ctx = CIContext()
let quiet = code.extent.insetBy(dx:-4, dy:-4)
let background = CIImage(color:.white).cropped(to:quiet)
let img = code.composited(over:background).transformed(by:CGAffineTransform(scaleX:10,y:10))
guard let cg = ctx.createCGImage(img, from: img.extent) else { exit(2) }
let png = NSMutableData()
guard let dest = CGImageDestinationCreateWithData(png, "public.png" as CFString, 1, nil) else { exit(3) }
CGImageDestinationAddImage(dest, cg, nil)
guard CGImageDestinationFinalize(dest) else { exit(4) }
guard let detector = CIDetector(ofType: CIDetectorTypeQRCode, context: ctx, options:[CIDetectorAccuracy:CIDetectorAccuracyHigh]), let verify = CIImage(data:png as Data) else {exit(5)}
let scan = detector.features(in:verify).compactMap{ ($0 as? CIQRCodeFeature)?.messageString }
guard scan.contains(message) else {exit(6)}
try (png as Data).write(to:file, options:.atomic)
"""
    subprocess.run(['/usr/bin/swift', '-', url, str(QR)], input=swift, text=True, check=True)
    if sys.stdout.isatty():
        subprocess.run(['/usr/bin/open', str(QR)], check=False)


class Bill(BaseHTTPRequestHandler):
    timeout = 12
    server_version = 'AnnualBill2026'
    sys_version = ''

    def log_message(self, *args):
        pass

    def do_HEAD(self):
        self.serve_page(False)

    def do_GET(self):
        self.serve_page(True)

    def serve_page(self, body):
        path = urlsplit(self.path).path
        if path in ('/', '/index.html'):
            file, mime = PAGE, 'text/html'
        elif path == '/loading-ideas.html':
            file, mime = ROOT / 'loading-ideas.html', 'text/html'
        elif re.fullmatch(r'/report/(?:data[.]json|[a-z]+[.]js)', path):
            file = ROOT / path[1:]
            mime = 'application/json' if file.suffix == '.json' else 'application/javascript'
        else:
            self.send_error(404)
            return
        if not file.is_file() or file.resolve() != file:
            self.send_error(404)
            return
        data = file.read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', mime + '; charset=utf-8')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Robots-Tag', 'noindex')
        self.end_headers()
        if body:
            try:
                self.wfile.write(data)
            except (ConnectionError, TimeoutError):
                pass


def main():
    host = local_address()
    url = f'http://{host}:{PORT}/'
    try:
        server = ThreadingHTTPServer((host, PORT), Bill)
    except OSError as error:
        if error.errno != errno.EADDRINUSE:
            raise
        existing = http.client.HTTPConnection(host, PORT, timeout=3)
        existing.request('HEAD', '/')
        response = existing.getresponse()
        if not response.getheader('Server', '').startswith('AnnualBill2026'):
            sys.exit('2026 端口已被其他程序使用。')
        existing.close()
        print('预览已经在运行', url, flush=True)
        generate_qr(url)
        return
    with server:
        print('手机和电脑请连接同一局域网。手机预览', url, flush=True)
        generate_qr(url)
        print('二维码已校验。保持窗口开启，按 Control + C 停止预览。', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == '__main__':
    main()
