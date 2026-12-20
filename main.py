import json
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).parent
app = FastAPI(title='Кабинет покупателя')
app.mount('/static', StaticFiles(directory=BASE_DIR / 'static'), name='static')

ORDER = json.loads((BASE_DIR / 'materials' / 'order.json').read_text(encoding='utf-8'))
ORDER['date'] = '12 декабря 2024'


@app.get('/')
def index():
    return FileResponse(BASE_DIR / 'static' / 'index.html')


@app.get('/api/order')
def order():
    return ORDER


@app.get('/download/invoice')
def download_invoice():
    return FileResponse(
        BASE_DIR / 'static' / 'invoice-demo.pdf',
        media_type='application/pdf',
        filename=ORDER['invoice']['filename'],
    )
