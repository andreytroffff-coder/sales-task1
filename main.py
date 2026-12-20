from pathlib import Path
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).parent
app = FastAPI(title='Кабинет покупателя')
app.mount('/static', StaticFiles(directory=BASE_DIR / 'static'), name='static')

ORDER = {
    'number': 'Заявка №З-2024-0187', 'date': '12 декабря 2024',
    'customer': {'name': 'ООО «Северный поток»', 'inn': '7708123456', 'address': '125047, г. Москва, ул. Лесная, д. 7', 'contact': 'Анна Петрова · +7 (495) 123-45-67'},
    'total': 131786,
    'items': [
        {'requested':'Ноутбук Lenovo ThinkPad E14 Gen 5','offered':'Lenovo ThinkPad E14 Gen 5 / i5-1335U','qty':4,'unit':'шт.','price':6100,'sum':24400,'shipping':'18 декабря'},
        {'requested':'Монитор 27" Dell P2723D','offered':'Dell P2723D, 2560×1440','qty':3,'unit':'шт.','price':6600,'sum':19800,'shipping':'19 декабря'},
        {'requested':'Клавиатура беспроводная Logitech K780','offered':'Logitech K780 Multi-Device','qty':6,'unit':'шт.','price':2800,'sum':16800,'shipping':'18 декабря'},
        {'requested':'Мышь компьютерная Logitech MX Master 3S','offered':'Logitech MX Master 3S Graphite','qty':5,'unit':'шт.','price':3040,'sum':15200,'shipping':'18 декабря'},
        {'requested':'Док-станция USB-C 12-в-1','offered':'Baseus Metal Gleam Series 12-in-1','qty':4,'unit':'шт.','price':3100,'sum':12400,'shipping':'20 декабря'},
        {'requested':'Гарнитура Jabra Evolve2 40','offered':'Jabra Evolve2 40 USB-C','qty':4,'unit':'шт.','price':2950,'sum':11800,'shipping':'20 декабря'},
        {'requested':'Веб-камера Logitech C920s','offered':'Logitech C920s Pro HD','qty':4,'unit':'шт.','price':2450,'sum':9800,'shipping':'19 декабря'},
        {'requested':'Рюкзак для ноутбука 15.6"','offered':'XD Design Bobby Hero Regular','qty':6,'unit':'шт.','price':1200,'sum':7200,'shipping':'22 декабря'},
        {'requested':'ИБП для рабочего места 1000 VA','offered':'APC Back-UPS BX1000MI','qty':2,'unit':'шт.','price':7193,'sum':14386,'shipping':'23 декабря'},
        {'requested':'Кресло офисное с подголовником','offered':None,'qty':4,'unit':'шт.','price':None,'sum':None,'shipping':None},
    ]
}

@app.get('/')
def index(): return FileResponse(BASE_DIR / 'static' / 'index.html')

@app.get('/api/order')
def order(): return ORDER

@app.get('/download/invoice')
def download_invoice():
    return FileResponse(BASE_DIR / 'static' / 'invoice.pdf', media_type='application/pdf', filename='schet-Z-2024-0187.pdf')
