# DevOps Final Project

Итоговая КТ по DevOps.

## Docker Compose

```bash
docker compose up -d
curl -fsS http://localhost:3000/
curl -fsS http://localhost:3000/health
curl -fsS http://localhost:3000/metrics
```

- Prometheus — `http://localhost:9090/targets`. Цель `app` должна быть `UP`.
- Grafana — `http://localhost:3001`. Для первого входа — `admin` / `admin`. Источник Prometheus уже настроен. В Explore можно выполнить запрос `up{job="app"}`.
- Если занят порт 3000, укажи свободный порт, например `APP_PORT=3002 docker compose up -d`.

## GitHub Actions

`lint` и `test` запускаются при push и pull request в `main` и `develop`. `test` стартует после `lint` и запускает PostgreSQL 16 как сервис. При пуше в `main` успешный `test` запускает `build-and-push`, который публикует образ в GHCR с тегами `latest` и полным SHA коммита.

## Ansible

Запускается на Ubuntu 24.04 с установленным Ansible. Если стек уже запущен через Compose из папки проекта, сначала останови его командой `docker compose down`, чтобы освободить порты.

```bash
ansible-playbook -K deploy.yml
ansible-playbook -K deploy.yml
sudo docker compose --project-directory /opt/devops-final ps
```

Плейбук копирует файлы в `/opt/devops-final` и поднимает там стек. При повторном запуске без изменений ожидается `changed=0` и `failed=0`.
