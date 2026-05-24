import os
from telethon import TelegramClient

# ================= НАСТРОЙКИ (ЗАМЕНИ НА СВОИ) =================
# Твои данные с my.telegram.org
API_ID = 1234567  # Твои цифры
API_HASH = 'твой_хэш_сюда'
PHONE = '+79XXXXXXXXX'  # Твой номер

# Канал, который будем "грабить"
CHANNEL = '@ibp95'

# Папка, куда всё сохранится. Она внутри static, чтобы сайт мог показывать файлы
BASE_DIR = os.path.join('static', 'downloads')


# ===============================================================

async def main():
    print(f">>> Подключаюсь к Телеграму...")
    # Создаём клиент и создаём папку для сохранения, если её нет
    client = TelegramClient('media_session', API_ID, API_HASH)
    os.makedirs(BASE_DIR, exist_ok=True)

    await client.start(PHONE)
    print(f">>> Захожу в канал {CHANNEL}...")

    # Получаем список всех сообщений (можно поменять лимит)
    messages = await client.get_messages(CHANNEL, limit=100)  # 100 последних постов

    print(f">>> Начинаю загрузку медиа. Это может занять время...")
    downloaded_count = 0

    for msg in messages:
        if msg.media:
            # Генерируем красивое имя файла на основе даты и ID сообщения
            timestamp = msg.date.strftime("%Y%m%d_%H%M%S")
            filename = f"{timestamp}_{msg.id}"

            # Скачиваем медиа, Telethon сам подставит правильное расширение
            filepath = await msg.download_media(file=os.path.join(BASE_DIR, filename))

            if filepath:
                print(f"  [✓] Скачал: {os.path.basename(filepath)}")
                downloaded_count += 1

    print(f"\n>>> Готово! Скачано {downloaded_count} медиа-файлов в папку '{BASE_DIR}'.")
    await client.disconnect()


if __name__ == '__main__':
    import asyncio

    # Запускаем наш асинхронный код
    asyncio.run(main())