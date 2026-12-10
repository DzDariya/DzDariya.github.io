from PIL import Image
import numpy as np
import os

REF = r'F:\OpenCode\WEB_Portfolio\public\images\brand-reference.png'
BLACK = r'F:\OpenCode\WEB_Portfolio\public\images\brand-text-black.png'

ref = Image.open(REF).convert('RGBA')
ref_arr = np.array(ref)
rh, rw, _ = ref_arr.shape
print(f"=== brand-reference.png ===")
print(f"Size: {rw}x{rh}, mode: {ref.mode}")
print(f"Alpha min: {ref_arr[:,:,3].min()}, max: {ref_arr[:,:,3].max()}")
print(f"Fully transparent pixels: {(ref_arr[:,:,3]==0).sum()} / {rh*rw}")

black = Image.open(BLACK).convert('RGBA')
black_arr = np.array(black)
bh, bw, _ = black_arr.shape
print(f"\n=== brand-text-black.png ===")
print(f"Size: {bw}x{bh}, mode: {black.mode}")
print(f"Alpha min: {black_arr[:,:,3].min()}, max: {black_arr[:,:,3].max()}")
print(f"Fully transparent pixels: {(black_arr[:,:,3]==0).sum()} / {bh*bw}")

# --- Анализ brand-reference.png ---
ref_alpha = ref_arr[:, :, 3]
ref_rgb = ref_arr[:, :, :3].astype(int)
ref_maxc = ref_rgb.max(axis=2)
ref_minc = ref_rgb.min(axis=2)
ref_sat = ref_maxc - ref_minc

# Непрозрачное содержимое
ref_nz = ref_alpha > 0
ref_rows = np.any(ref_nz, axis=1)
ref_cols = np.any(ref_nz, axis=0)
ref_top, ref_bottom = np.where(ref_rows)[0][[0, -1]]
ref_left, ref_right = np.where(ref_cols)[0][[0, -1]]
print(f"\n--- Содержимое brand-reference ---")
print(f"bbox: [{ref_left},{ref_top}]-[{ref_right},{ref_bottom}], w={ref_right-ref_left+1}, h={ref_bottom-ref_top+1}")

# Высоконасыщенные пиксеси (элементы логотипа)
m = ref_sat > 40
m_rows = np.any(m, axis=1)
m_cols = np.any(m, axis=0)
mtop, mbottom = np.where(m_rows)[0][[0, -1]]
mleft, mright = np.where(m_cols)[0][[0, -1]]
print(f"sat>40 bbox: [{mleft},{mtop}]-[{mright},{mbottom}], w={mright-mleft+1}, h={mbottom-mtop+1}")

# Профиль по X: где есть насыщенные пиксели
x_profile = np.any(m, axis=0)
# Найти 연속ные Runs
def find_runs(profile):
    runs = []
    in_run = False
    start = 0
    for i, v in enumerate(profile):
        if v and not in_run:
            start = i; in_run = True
        elif not v and in_run:
            runs.append((start, i - 1)); in_run = False
    if in_run:
        runs.append((start, len(profile) - 1))
    return runs

x_runs = find_runs(x_profile)
print(f"\n--- Горизонтальные Runs (sat>40) в brand-reference ---")
for g in x_runs:
    print(f"  x={g[0]}..{g[1]}  width={g[1]-g[0]+1}")

# Вертикальные Runs
y_profile = np.any(m, axis=1)
y_runs = find_runs(y_profile)
print(f"\n--- Вертикальные Runs (sat>40) в brand-reference ---")
for g in y_runs:
    print(f"  y={g[0]}..{g[1]}  height={g[1]-g[0]+1}")

# --- Детальный анализ зоны переплетения: x от 850 до 1050 ---
print(f"\n--- Детальный профиль по X (x=800..1100, шаг 10) для brand-reference ---")
for x in range(800, 1101, 10):
    col_sat = ref_sat[:, x]
    col_alpha = ref_alpha[:, x]
    sat_pixels = np.where(col_sat > 40)[0]
    if len(sat_pixels) > 0:
        print(f"  x={x}: sat>40 на y={sat_pixels.min()}..{sat_pixels.max()} (count={len(sat_pixels)})")
    else:
        print(f"  x={x}: нет sat>40")

# --- Детальный профиль по Y (y=300..576, шаг 20) ---
print(f"\n--- Детальный профиль по Y (y=300..576, шаг 20) для brand-reference ---")
for y in range(300, 577, 20):
    row_sat = ref_sat[y, :]
    row_alpha = ref_alpha[y, :]
    sat_pixels = np.where(row_sat > 40)[0]
    if len(sat_pixels) > 0:
        print(f"  y={y}: sat>40 на x={sat_pixels.min()}..{sat_pixels.max()} (count={len(sat_pixels)})")
    else:
        print(f"  y={y}: нет sat>40")

# --- Сравнение с brand-text-black.png ---
print(f"\n=== Сравнение brand-text-black.png ===")
black_alpha = black_arr[:, :, 3]
black_rgb = black_arr[:, :, :3].astype(int)
black_maxc = black_rgb.max(axis=2)
black_minc = black_rgb.min(axis=2)
black_sat = black_maxc - black_minc

black_m = black_sat > 40
bx_runs = find_runs(np.any(black_m, axis=0))
print(f"--- Горизонтальные Runs (sat>40) в brand-text-black ---")
for g in bx_runs:
    print(f"  x={g[0]}..{g[1]}  width={g[1]-g[0]+1}")

by_runs = find_runs(np.any(black_m, axis=1))
print(f"--- Вертикальные Runs (sat>40) в brand-text-black ---")
for g in by_runs:
    print(f"  y={g[0]}..{g[1]}  height={g[1]-g[0]+1}")

# --- Оценка: можно ли выделить текст из brand-reference без знака ---
# Текст начинается примерно с x=950 (из предыдущего анализа)
# Знак заканчивается примерно x=949
# Проверим перекрытие: есть ли насыщенные пиксели знака справа от x=900 и текста слева от x=1000
print(f"\n--- Проверка переплетения ---")
# Пиксели знака (левая часть) справа от x=900
z_right = np.any(m[:, 900:], axis=1)
z_right_rows = np.where(z_right)[0]
if len(z_right_rows) > 0:
    print(f"Знак имеет sat>40 пиксели справа от x=900 на y={z_right_rows.min()}..{z_right_rows.max()}")
else:
    print("Знак НЕ имеет sat>40 пикселей справа от x=900")

# Пиксели текста (правая часть) слева от x=1000
t_left = np.any(m[:, :1000], axis=1)
t_left_rows = np.where(t_left)[0]
if len(t_left_rows) > 0:
    print(f"Текст имеет sat>40 пиксели слева от x=1000 на y={t_left_rows.min()}..{t_left_rows.max()}")
else:
    print("Текст НЕ имеет sat>40 пикселей слева от x=1000")

# Проверка конкретной зоны переплетения: буква И фамилии + нижний виток знака
# Ищем где буква И (large) может быть
print(f"\n--- Зона posibles переплетения (y=350..576, x=850..1100) ---")
zone = m[350:576, 850:1100]
zone_rows = np.where(np.any(zone, axis=1))[0] + 350
zone_cols = np.where(np.any(zone, axis=0))[0] + 850
if len(zone_rows) > 0:
    print(f"sat>40 пиксели в зоне: y={zone_rows.min()}..{zone_rows.max()}, x={zone_cols.min()}..{zone_cols.max()}")
else:
    print("Нет sat>40 пикселей в этой зоне")

EOF
