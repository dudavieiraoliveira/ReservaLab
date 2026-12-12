# ReservaLab

Aplicacao para consultar, criar, editar e cancelar reservas de laboratorios, com API Django REST Framework e interface Next.js + Tailwind CSS.

## Requisitos

- Python 3.10 ou superior
- Node.js e npm

## Backend

Na raiz do projeto, crie e ative o ambiente virtual e instale as dependencias:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
Set-Location backend
python manage.py migrate
python manage.py loaddata laboratorios
python manage.py test reservas
python manage.py runserver
```

A API ficara em `http://127.0.0.1:8000/api/`. Os dados iniciais estao em `backend/reservas/fixtures/laboratorios.json`; o banco SQLite local e criado pelas migrations.

## Frontend

Em outro terminal, a partir da raiz do projeto:

```powershell
Set-Location frontend
npm install
npm run dev
```

A interface ficara em `http://localhost:3000`. O Next.js acessa a API no servidor em `http://127.0.0.1:8000/api`; se necessario, configure `API_URL`.

## Regras de reserva

- A data nao pode estar no passado.
- O horario de fim deve ser posterior ao inicio.
- Reservas do mesmo laboratorio e data nao podem se sobrepor.
- Uma reserva pode terminar no mesmo horario em que a proxima comeca.
- Reservas simultaneas em laboratorios diferentes sao permitidas.
