s<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,50:ff003c,100:000000&height=200&section=header&text=Async%20ETL%20Pipeline&fontSize=60&fontColor=ffd700&animation=twinkling&fontAlignY=40&desc=Python%20%7C%20FastAPI%20%7C%20PostgreSQL%20%7C%20React&descAlignY=60&descSize=20" />
</div>

<br/>

<div align="center" style="font-size: 20px; line-height: 1.6;">
  <p><strong>Высокопроизводительный ETL-пайплайн и веб-дашборд для сбора криптовалютных данных</strong></p>
  <p><code>Python</code> <code>AsyncIO</code> <code>FastAPI</code> <code>PostgreSQL</code> <code>SQLAlchemy</code> <code>Docker</code> <code>React</code> <code>Tailwind</code></p>
</div>

<br/>

<div align="center">
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Python-3.12+-yellow?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Ready-blue?style=for-the-badge&logo=docker&logoColor=white" />
</div>

<br/>

<div align="center">
  <h3 style="font-size: 28px;">О проекте</h3>
</div>

<div align="center" style="font-size: 18px; line-height: 1.6; max-width: 800px; margin: 0 auto;">
  <p>Этот проект — демонстрация возможностей асинхронного Python в сборе данных и построении защищенных веб-приложений.</p>
  <p>Пайплайн собирает данные с публичного API CoinGecko каждые 5 минут, валидирует их через <strong>Pydantic</strong> и сохраняет в <strong>PostgreSQL</strong> через пул соединений <strong>SQLAlchemy (asyncpg)</strong>. Пользовательский интерфейс построен на <strong>React</strong> с использованием современных анимаций и строгой защитой от XSS-атак.</p>
</div>

<br/>

<div align="center">
  <h3 style="font-size: 28px;">Архитектура и возможности</h3>
</div>

<div align="center" style="font-size: 18px; line-height: 1.6;">
  <p>1. <strong>Extract (Сбор):</strong> Асинхронные запросы к API с обработкой ошибок и повторными попытками (экспоненциальный backoff через <code>tenacity</code>).</p>
  <p>2. <strong>Transform (Валидация):</strong> Приведение к единому формату и строгая типизация через <code>pydantic</code>.</p>
  <p>3. <strong>Load (Загрузка):</strong> Неблокирующая запись в базу данных с защитой от дубликатов (<code>ON CONFLICT DO NOTHING</code>).</p>
  <p>4. <strong>API (FastAPI):</strong> Асинхронный бэкенд для отдачи истории цен и сводок.</p>
  <p>5. <strong>Frontend (React):</strong> Динамический дашборд с графиками (Recharts), анимациями (Framer Motion) и поддержкой клавиши Enter.</p>
  <p>6. <strong>Security:</strong> Защита от XSS (CSP, валидация URL), SQL-инъекций (параметризация запросов) и кликджекинга (X-Frame-Options).</p>
</div>

<br/>

<div align="center">
  <h3 style="font-size: 28px;">Технологии</h3>
</div>

<p align="center">
  <table align="center" style="border-collapse: collapse; border: 1px solid #30363d; background-color: #0d1117;">
    <tr>
      <td align="center" style="padding: 15px; border: 1px solid #30363d;"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="50" /><br/><span style="font-size: 14px; color: #fff;">Python</span></td>
      <td align="center" style="padding: 15px; border: 1px solid #30363d;"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" width="50" /><br/><span style="font-size: 14px; color: #fff;">FastAPI</span></td>
      <td align="center" style="padding: 15px; border: 1px solid #30363d;"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="50" /><br/><span style="font-size: 14px; color: #fff;">PostgreSQL</span></td>
      <td align="center" style="padding: 15px; border: 1px solid #30363d;"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="50" /><br/><span style="font-size: 14px; color: #fff;">React</span></td>
      <td align="center" style="padding: 15px; border: 1px solid #30363d;"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" width="50" /><br/><span style="font-size: 14px; color: #fff;">Docker</span></td>
    </tr>
  </table>
</p>

<br/>

<div align="center">
  <h3 style="font-size: 28px;">Быстрый старт</h3>
</div>

<div align="center" style="font-size: 18px; line-height: 1.6;">
  <p>1. Собери и запусти контейнеры (БД + ETL + API):</p>
  <pre style="background: #161b22; padding: 15px; border-radius: 6px; border: 1px solid #30363d; display: inline-block; color: #ff003c;"><code>docker compose up --build -d</code></pre>
  
  <p>2. Запусти фронтенд (в отдельном терминале):</p>
  <pre style="background: #161b22; padding: 15px; border-radius: 6px; border: 1px solid #30363d; display: inline-block; color: #ffd700;"><code>cd frontend && npm install && npm run dev</code></pre>
  
  <p>3. Открой дашборд в браузере: <code>http://localhost:5173</code></p>
</div>

<br/>

<div align="center">
  <h3 style="font-size: 28px;">Тестирование и проверка</h3>
</div>

<div align="center" style="font-size: 18px; line-height: 1.6;">
  <p>Проверь, что данные успешно записались в базу:</p>
  <pre style="background: #161b22; padding: 15px; border-radius: 6px; border: 1px solid #30363d; display: inline-block;"><code>docker exec -it etl_postgres psql -U etl_user -d etl_db -c "SELECT * FROM crypto_prices;"</code></pre>
  <p>Логи ETL-пайплайна доступны в файле <code>etl.log</code> или через <code>docker compose logs -f etl</code>.</p>
</div>

<br/>

<div align="center">
  <h3 style="font-size: 28px;">Связь с автором</h3>
</div>

<div align="center" style="margin-bottom: 30px;">
  <a href="https://t.me/xxxdanyacookie"><img src="https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" /></a>
  <a href="https://vk.com/xxxdanyacookie"><img src="https://img.shields.io/badge/VK-0077FF?style=for-the-badge&logo=vk&logoColor=white" /></a>
</div>

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:ff003c,50:000000,100:000000&height=100&section=footer" />
</div>