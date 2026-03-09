import time
import os
import sys

# Windows ke liye sound
import winsound

def clear():
    os.system("cls")

gf_name = "Anjali"

def type_text(text, speed=0.05):
    for char in text:
        sys.stdout.write(char)
        sys.stdout.flush()
        time.sleep(speed)
    print()

# 🎵 REAL SOUND MUSIC
def play_music():
    notes = [600, 700, 800, 700, 600]
    for _ in range(3):
        for note in notes:
            winsound.Beep(note, 200)

clear()
play_music()

messages = [
    f"🎉 Happy Birthday {gf_name} 🎂",
    "Tum meri zindagi ho 💖",
    "Tumhare bina sab adhura hai ✨",
    "I LOVE YOU ❤️"
]

for msg in messages:
    type_text(msg)
    time.sleep(1)

# ❤️ BIG HEART
heart = [
"   ❤️❤️     ❤️❤️   ",
" ❤️❤️❤️❤️ ❤️❤️❤️❤️ ",
"❤️❤️❤️❤️❤️❤️❤️❤️❤️",
" ❤️❤️❤️❤️❤️❤️❤️❤️ ",
"   ❤️❤️❤️❤️❤️❤️   ",
"     ❤️❤️❤️❤️     ",
"       ❤️❤️❤️       ",
"         ❤️         "
]

for _ in range(2):
    clear()
    for line in heart:
        print(line)
        time.sleep(0.15)

play_music()
print(f"\n{gf_name} ❤️ I LOVE YOU FOREVER 😘")