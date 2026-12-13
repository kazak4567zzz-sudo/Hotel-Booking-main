# Backend-ті жергілікті іске қосу

Backend — `backend/` қалтасындағы Node.js / Express API. Жергілікті MariaDB жоба ішіндегі `.local/` қалтасында сақталады. Windows қызметі орнатылмайды.

## Күнделікті іске қосу

Жобаның негізгі қалтасынан:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\start-backend.ps1
```

- API: http://localhost:5000
- Дерекқор байланысын тексеру: http://localhost:5000/health
- Сайт: http://localhost:3034
- Әкімші панелі: http://localhost:3033
- Дерекқор: `127.0.0.1:3307`, база: `hotel_booking_system`.

Сайт пен әкімші панелін іске қосу командалары: `frontend/` ішінде `npm.cmd run dev`, `admin-panel/` ішінде `npm.cmd start`.

## Сынақ аккаунттары

| Аккаунт | Электрондық пошта | Құпиясөз |
| --- | --- | --- |
| Әкімші | admin@example.com | admin123 |
| Қонақ | guest@example.com | user123 |

Бұлар жергілікті тексеруге арналған аккаунттар. Базаға төрт қазақша нөмір және брондау мысалдары қосылады.

## Пошта

Жергілікті `EMAIL_MODE=log` режимінде хаттар сыртқа жіберілмейді. Растау және құпиясөзді қалпына келтіру сілтемелері бар хаттарды `.local/mail/` ішіндегі JSON файлдарынан қарауға болады.

Нақты хат жіберу үшін `backend/.env` файлындағы SMTP параметрлерін толтырып, `EMAIL_MODE=smtp` орнатыңыз. Төлемдер қолданыстағы UPI деректерін қолмен тексеру тәртібімен жұмыс істейді.

## Тексеру

```powershell
cd backend
npm.cmd run test:local
```

Тексеру дерекқорды, нөмірлер мен суреттерді, тіркелуді, кіруді, поштаны растауды, брондауды, бас тартуды, құпиясөзді қалпына келтіруді және әкімші панелінің API-сын тексереді. Өзі құрған сынақ аккаунты мен брондауларын соңынан жояды.

## Басқа компьютерде бастапқы дайындау

1. `frontend`, `admin-panel`, `backend` қалталарында `npm.cmd ci` орындаңыз.
2. [MariaDB ресми архивінен](https://archive.mariadb.org/mariadb-11.8.10/winx64-packages/) `mariadb-11.8.10-winx64.zip` файлын жүктеп, `.local/mariadb.zip` ретінде сақтаңыз. [ZIP арқылы орнату нұсқаулығы](https://mariadb.com/docs/server/server-management/install-and-upgrade-mariadb/installing-mariadb/binary-packages/installing-mariadb-windows-zip-packages).
3. Іске қосыңыз:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup-backend.ps1
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\start-backend.ps1
```

Архив SHA-256 арқылы тексеріледі. Дерекқор мен JWT үшін кездейсоқ құпиялар жасалады. Бар дерекқор кестелері қайта дайындау кезінде өшірілмейді. Деректер мен құпиялар `.gitignore` арқылы репозиторийден шығарылған.
