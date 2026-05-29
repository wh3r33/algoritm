const lessons = [
  {
    topic: "Массивы",
    title: "Сумма элементов массива",
    level: "base",
    icon: "Σ",
    accent: "#e9474f",
    height: 148,
    why: "Классический проход по массиву: заводим накопитель и индекс, пока индекс меньше n.",
    input: "5\\n1 2 3 4 5",
    output: "15",
    code: `n = int(input())
nums = list(map(int, input().split()))

result = 0
i = 0

while i < n:
    result = result + nums[i]
    i = i + 1

print(result)`
  },
  {
    topic: "Массивы",
    title: "Максимум в массиве",
    level: "base",
    icon: "↑",
    accent: "#3478f6",
    height: 176,
    why: "Первый элемент берем как текущий максимум, потом сравниваем с каждым следующим.",
    input: "5\\n4 9 1 9 2",
    output: "9",
    code: `n = int(input())
nums = list(map(int, input().split()))

max_value = nums[0]

i = 1
while i < n:
    if nums[i] > max_value:
        max_value = nums[i]
    i = i + 1

print(max_value)`
  },
  {
    topic: "Массивы",
    title: "Сколько раз встречается число",
    level: "base",
    icon: "#",
    accent: "#15a889",
    height: 132,
    why: "Счетчик увеличивается только тогда, когда текущий элемент равен target.",
    input: "6\\n1 3 3 2 3 5\\n3",
    output: "3",
    code: `n = int(input())
nums = list(map(int, input().split()))
target = int(input())

count = 0
i = 0

while i < n:
    if nums[i] == target:
        count = count + 1
    i = i + 1

print(count)`
  },
  {
    topic: "Массивы",
    title: "Второй максимум",
    level: "middle",
    icon: "2",
    accent: "#7b61ff",
    height: 192,
    why: "Держим два лучших значения. Если нашли новый максимум, старый максимум становится вторым.",
    input: "6\\n7 2 9 4 8 1",
    output: "8",
    code: `n = int(input())
nums = list(map(int, input().split()))

max1 = nums[0]
max2 = -10**18

i = 1
while i < n:
    if nums[i] > max1:
        max2 = max1
        max1 = nums[i]
    elif nums[i] > max2:
        max2 = nums[i]
    i = i + 1

print(max2)`
  },
  {
    topic: "Массивы",
    title: "Изменить элементы после минимума",
    level: "middle",
    icon: "−",
    accent: "#ff7a90",
    height: 150,
    why: "Находим индекс минимума и максимум всего массива. Все элементы после минимума уменьшаем на максимум.",
    input: "4 2 7 1 8 3",
    output: "4 2 7 1 0 -5",
    code: `nums = list(map(int, input().split()))

min_idx = nums.index(min(nums))
max_val = max(nums)

for i in range(min_idx + 1, len(nums)):
    nums[i] -= max_val

print(*nums)`
  },
  {
    topic: "Массивы",
    title: "Положительные и отрицательные",
    level: "middle",
    icon: "+−",
    accent: "#f7bd38",
    height: 170,
    why: "Сначала считаем знаки, потом меняем каждый элемент в зависимости от его знака.",
    input: "1 -2 0 5 -7",
    output: "-1 0 0 3 -9",
    code: `nums = list(map(int, input().split()))

pos = sum(x > 0 for x in nums)
neg = sum(x < 0 for x in nums)

for i in range(len(nums)):
    if nums[i] > 0:
        nums[i] -= neg
    elif nums[i] < 0:
        nums[i] -= pos

print(*nums)`
  },
  {
    topic: "Массивы",
    title: "Разворот между min и max",
    level: "middle",
    icon: "↔",
    accent: "#111827",
    height: 142,
    why: "Находим позиции минимума и максимума, выбираем границы и переворачиваем срез.",
    input: "5 1 4 9 2 3",
    output: "5 9 4 1 2 3",
    code: `nums = list(map(int, input().split()))

min_i = nums.index(min(nums))
max_i = nums.index(max(nums))

l, r = min(min_i, max_i), max(min_i, max_i)

nums[l:r+1] = nums[l:r+1][::-1]

print(*nums)`
  },
  {
    topic: "Массивы",
    title: "Циклический сдвиг вправо",
    level: "middle",
    icon: "↻",
    accent: "#00a6a6",
    height: 164,
    why: "Берем последние k элементов и переносим их в начало. k %= n защищает от больших сдвигов.",
    input: "5\\n1 2 3 4 5\\n2",
    output: "4 5 1 2 3",
    code: `n = int(input())
nums = list(map(int, input().split()))
k = int(input())

k %= n
nums = nums[-k:] + nums[:-k]

print(*nums)`
  },
  {
    topic: "Массивы",
    title: "Локальные максимумы",
    level: "middle",
    icon: "⌃",
    accent: "#dc5f00",
    height: 136,
    why: "Проверяем только внутренние элементы: у первого и последнего нет двух соседей.",
    input: "6\\n1 3 2 4 1 5",
    output: "2",
    code: `n = int(input())
nums = list(map(int, input().split()))

count = 0
i = 1

while i < n - 1:
    if nums[i] > nums[i - 1] and nums[i] > nums[i + 1]:
        count = count + 1
    i = i + 1

print(count)`
  },
  {
    topic: "Массивы",
    title: "Обратная перестановка",
    level: "hard",
    icon: "π",
    accent: "#7c3aed",
    height: 190,
    why: "Если p[i] = value, то в обратной перестановке на позиции value - 1 лежит i + 1.",
    input: "4\\n2 3 4 1",
    output: "4 1 2 3",
    code: `n = int(input())
p = list(map(int, input().split()))

a = [0] * n

i = 0
while i < n:
    value = p[i]
    a[value - 1] = i + 1
    i = i + 1

i = 0
while i < n:
    print(a[i], end=" ")
    i = i + 1`
  },
  {
    topic: "Матрицы",
    title: "Треугольники 0, 1, 2",
    level: "base",
    icon: "▧",
    accent: "#2563eb",
    height: 170,
    why: "Главная идея: сравнивать сумму индексов i + j с n - 1.",
    input: "4",
    output: "0 0 0 1\\n0 0 1 2\\n0 1 2 2\\n1 2 2 2",
    code: `n = int(input())

for i in range(n):
    row = []
    for j in range(n):
        if i + j < n - 1:
            row.append('0')
        elif i + j == n - 1:
            row.append('1')
        else:
            row.append('2')
    print(' '.join(row))`
  },
  {
    topic: "Матрицы",
    title: "Симметричная матрица",
    level: "middle",
    icon: "≡",
    accent: "#0f766e",
    height: 150,
    why: "Достаточно проверить пары выше главной диагонали: a[i][j] и a[j][i].",
    input: "3\\n1 2 3\\n2 5 6\\n3 6 9",
    output: "yes",
    code: `n = int(input())
a = [list(map(int, input().split())) for _ in range(n)]

is_symmetric = True

for i in range(n):
    for j in range(i + 1, n):
        if a[i][j] != a[j][i]:
            is_symmetric = False
            break
    if not is_symmetric:
        break

print("yes" if is_symmetric else "no")`
  },
  {
    topic: "Матрицы",
    title: "Сапер вокруг мин",
    level: "hard",
    icon: "*",
    accent: "#be123c",
    height: 210,
    why: "Для каждой мины проходим по восьми соседям и увеличиваем счетчики.",
    input: "3 4\\n2\\n1 1\\n2 3",
    output: "* 1 1 1\\n1 2 * 1\\n0 1 1 1",
    code: `n, m = map(int, input().split())
w = int(input())

a = [[0] * m for _ in range(n)]
d = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]

for _ in range(w):
    x, y = map(lambda x: int(x)-1, input().split())
    a[x][y] = '*'

    for dx, dy in d:
        nx, ny = x + dx, y + dy
        if 0 <= nx < n and 0 <= ny < m and a[nx][ny] != '*':
            a[nx][ny] += 1

for r in a:
    print(*r)`
  },
  {
    topic: "Матрицы",
    title: "Поворот матрицы на 90°",
    level: "hard",
    icon: "⟳",
    accent: "#ea580c",
    height: 184,
    why: "Новая строка получается из старого столбца. Индекс n - 1 - i отвечает за разворот.",
    input: "2 3\\n1 2 3\\n4 5 6",
    output: "3 2\\n4 1\\n5 2\\n6 3",
    code: `n, m = map(int, input().split())
a = [list(map(int, input().split())) for _ in range(n)]

res = [[0] * n for _ in range(m)]

for i in range(n):
    for j in range(m):
        res[j][n - 1 - i] = a[i][j]

print(m, n)
for row in res:
    print(' '.join(map(str, row)))`
  },
  {
    topic: "Матрицы",
    title: "Количество путей в таблице",
    level: "middle",
    icon: "⌗",
    accent: "#16a34a",
    height: 188,
    why: "В каждую клетку можно прийти сверху или слева, поэтому складываем эти два числа.",
    input: "3 4",
    output: "10",
    code: `n, m = map(int, input().split())

dp = [[0] * m for _ in range(n)]

for j in range(m):
    dp[0][j] = 1

for i in range(n):
    dp[i][0] = 1

for i in range(1, n):
    for j in range(1, m):
        dp[i][j] = dp[i-1][j] + dp[i][j-1]

print(dp[n-1][m-1])`
  },
  {
    topic: "Матрицы",
    title: "Таблица путей с выравниванием",
    level: "middle",
    icon: "▦",
    accent: "#0891b2",
    height: 154,
    why: "Та же динамика, но выводим всю таблицу в красивых колонках.",
    input: "4 4",
    output: "     1     1     1     1",
    code: `n, m = map(int, input().split())

a = [[1] * m for _ in range(n)]

for i in range(1, n):
    for j in range(1, m):
        a[i][j] = a[i-1][j] + a[i][j-1]

for r in a:
    print(*[f"{x:6d}" for x in r], sep="")`
  },
  {
    topic: "Матрицы",
    title: "Спираль из центра",
    level: "hard",
    icon: "◎",
    accent: "#9333ea",
    height: 224,
    why: "Двигаемся вверх, влево, вниз, вправо. После двух направлений длина шага растет.",
    input: "2",
    output: "матрица 5 x 5",
    code: `n = int(input())

s = 2 * n + 1
a = [[0] * s for _ in range(s)]

x = y = n
d = [(-1,0),(0,-1),(1,0),(0,1)]

num = step = 1

while num < s * s:
    for i, (dx, dy) in enumerate(d):
        for _ in range(step):
            if num >= s * s:
                break
            x += dx
            y += dy
            a[x][y] = num
            num += 1
        if i % 2:
            step += 1

for r in a:
    print(*[f"{x:3d}" for x in r], sep="")`
  },
  {
    topic: "Матрицы",
    title: "Змейка по строкам",
    level: "middle",
    icon: "S",
    accent: "#db2777",
    height: 156,
    why: "Четные строки заполняем слева направо, нечетные справа налево.",
    input: "3 4",
    output: "  0  1  2  3\\n  7  6  5  4\\n  8  9 10 11",
    code: `n, m = map(int, input().split())

a = [[0] * m for _ in range(n)]
val = 0

for i in range(n):
    if i % 2 == 0:
        for j in range(m):
            a[i][j] = val
            val += 1
    else:
        for j in range(m - 1, -1, -1):
            a[i][j] = val
            val += 1

for row in a:
    print("".join(f"{x:3d}" for x in row))`
  },
  {
    topic: "Матрицы",
    title: "Заполнение по диагоналям",
    level: "hard",
    icon: "╱",
    accent: "#ca8a04",
    height: 168,
    why: "Сумма i + j задает номер диагонали, поэтому перебираем все возможные суммы.",
    input: "3 4",
    output: "диагональное заполнение числами",
    code: `n, m = map(int, input().split())

a = [[0] * m for _ in range(n)]
val = 0

for s in range(n + m - 1):
    for i in range(n):
        j = s - i
        if 0 <= j < m:
            a[i][j] = val
            val += 1

for row in a:
    print("".join(f"{x:3d}" for x in row))`
  },
  {
    topic: "Списки",
    title: "Удалить все значения",
    level: "base",
    icon: "×",
    accent: "#ef4444",
    height: 136,
    why: "List comprehension оставляет только элементы, которые не равны val.",
    input: "5\\n1 2 3 2 4\\n2",
    output: "1 3 4",
    code: `n = int(input())
nums = list(map(int, input().split()))
val = int(input())

res = [x for x in nums if x != val]

print(*res if res else ["None"])`
  },
  {
    topic: "Списки",
    title: "Средний элемент",
    level: "base",
    icon: "•",
    accent: "#2563eb",
    height: 126,
    why: "Индекс середины для нечетной длины равен n // 2.",
    input: "5\\n10 20 30 40 50",
    output: "30",
    code: `n = int(input())
nums = list(map(int, input().split()))

mid = n // 2

print(nums[mid])`
  },
  {
    topic: "Списки",
    title: "Круговой список соседей",
    level: "hard",
    icon: "○",
    accent: "#7c2d12",
    height: 206,
    why: "Массивы l и r хранят левого и правого соседа. После удаления меняем только две связи.",
    input: "4\\nAnn Bob Cat Dan\\n2 3",
    output: "Ann Cat\\nAnn Dan",
    code: `n = int(input())
names = input().split()
q = list(map(lambda x: int(x)-1, input().split()))

l = [i-1 for i in range(n)]
r = [i+1 for i in range(n)]

l[0] = n - 1
r[-1] = 0

for p in q:
    print(names[l[p]], names[r[p]])
    r[l[p]] = r[p]
    l[r[p]] = l[p]`
  },
  {
    topic: "Стек",
    title: "Команды стека",
    level: "base",
    icon: "▤",
    accent: "#111827",
    height: 176,
    why: "Стек работает по принципу последний пришел, первый вышел: append и pop с конца.",
    input: "push 3\\nback\\npop\\nexit",
    output: "ok\\n3\\n3\\nbye",
    code: `s = []

while True:
    c = input().split()

    if c[0] == "push":
        s.append(int(c[1]))
        print("ok")
    elif c[0] == "pop":
        print(s.pop() if s else "error")
    elif c[0] == "back":
        print(s[-1] if s else "error")
    elif c[0] == "size":
        print(len(s))
    elif c[0] == "clear":
        s.clear()
        print("ok")
    else:
        print("bye")
        break`
  },
  {
    topic: "Стек",
    title: "Правильная скобочная последовательность",
    level: "middle",
    icon: "()",
    accent: "#059669",
    height: 154,
    why: "Открывающие скобки кладем в стек, закрывающие должны совпасть с последней открытой.",
    input: "([{}])",
    output: "yes",
    code: `s = input()
st = []

for x in s:
    if x in "([{":
        st.append(x)
    elif not st or (x == ")" and st.pop() != "(") or \\
         (x == "]" and st.pop() != "[") or \\
         (x == "}" and st.pop() != "{"):
        print("no")
        break
else:
    print("yes" if not st else "no")`
  },
  {
    topic: "Стек",
    title: "Польская запись",
    level: "middle",
    icon: "RPN",
    accent: "#7c3aed",
    height: 204,
    why: "Числа кладем в стек, оператор берет два последних числа и возвращает результат обратно.",
    input: "2 3 + 4 *",
    output: "20",
    code: `expression = input().strip().split()
stack = []

for token in expression:
    if token.isdigit():
        stack.append(int(token))
    else:
        b = stack.pop()
        a = stack.pop()

        if token == '+':
            stack.append(a + b)
        elif token == '-':
            stack.append(a - b)
        elif token == '*':
            stack.append(a * b)

print(stack[-1])`
  },
  {
    topic: "Стек",
    title: "Сколько скобок удалить",
    level: "middle",
    icon: "±",
    accent: "#0891b2",
    height: 146,
    why: "open хранит лишние открывающие, bad считает закрывающие без пары.",
    input: "())(()",
    output: "2",
    code: `s = input()

open_count = 0
bad = 0

for ch in s:
    if ch == '(':
        open_count += 1
    else:
        if open_count > 0:
            open_count -= 1
        else:
            bad += 1

print(open_count + bad)`
  },
  {
    topic: "Стек",
    title: "Игра в пьяницу",
    level: "hard",
    icon: "9",
    accent: "#b91c1c",
    height: 198,
    why: "deque позволяет быстро забирать карты слева и добавлять их справа.",
    input: "1 3 5 7 9\\n2 4 6 8 0",
    output: "second 5",
    code: `from collections import deque

a = deque(map(int, input().split()))
b = deque(map(int, input().split()))

steps = 0

while a and b and steps < 10**6:
    x = a.popleft()
    y = b.popleft()

    if (x > y and not (x == 9 and y == 0)) or (x == 0 and y == 9):
        a += [x, y]
    else:
        b += [x, y]

    steps += 1

print("botva" if steps >= 10**6 else ("first " + str(steps) if a else "second " + str(steps)))`
  },
  {
    topic: "Стек",
    title: "Максимальный прямоугольник в гистограмме",
    level: "hard",
    icon: "▥",
    accent: "#ea580c",
    height: 218,
    why: "Стек хранит индексы возрастающих высот. Когда высота падает, считаем площади.",
    input: "7 2 1 4 5 1 3 3",
    output: "8",
    code: `n, *h = map(int, input().split())
stack = []
ans = 0

for i in range(n + 1):
    cur = h[i] if i < n else 0

    while stack and h[stack[-1]] > cur:
        height = h[stack.pop()]
        width = i if not stack else i - stack[-1] - 1
        ans = max(ans, height * width)

    stack.append(i)

print(ans)`
  },
  {
    topic: "Очередь",
    title: "Команды очереди",
    level: "base",
    icon: "→",
    accent: "#2563eb",
    height: 178,
    why: "Очередь: первый пришел, первый вышел. В учебном варианте pop(0), в боевом лучше deque.",
    input: "push 5\\nfront\\npop\\nexit",
    output: "ok\\n5\\n5\\nbye",
    code: `q = []

while 1:
    s = input().split()
    c = s[0]

    if c == 'push':
        q += [s[1]]
        print('ok')
    elif c in ['pop', 'front']:
        if q:
            print(q.pop(0) if c == 'pop' else q[0])
        else:
            print('error')
    elif c == 'size':
        print(len(q))
    elif c == 'clear':
        q = []
        print('ok')
    else:
        print('bye')
        break`
  },
  {
    topic: "Очередь",
    title: "Расписание обслуживания",
    level: "middle",
    icon: "⏱",
    accent: "#16a34a",
    height: 142,
    why: "Каждый клиент стартует либо в момент прихода, либо когда освободится предыдущий.",
    input: "3\\n0 5\\n2 3\\n10 1",
    output: "0\\n5\\n10",
    code: `n = int(input())
end = 0

for _ in range(n):
    a, t = map(int, input().split())

    start = max(a, end)
    print(start)

    end = start + t`
  },
  {
    topic: "Очередь",
    title: "ADD, NEXT, COUNT",
    level: "base",
    icon: "Q",
    accent: "#db2777",
    height: 156,
    why: "Храним имена в очереди, NEXT удаляет первого, COUNT показывает длину.",
    input: "4\\nADD Tim\\nADD Max\\nCOUNT\\nNEXT",
    output: "2",
    code: `q = []
n = int(input())

for _ in range(n):
    s = input().split()

    if s[0] == 'ADD':
        q += [s[1]]
    elif s[0] == 'NEXT':
        if q:
            q.pop(0)
        else:
            print('Queue is empty')
    else:
        print(len(q))`
  },
  {
    topic: "Строки",
    title: "Палиндром без лишних символов",
    level: "base",
    icon: "Aa",
    accent: "#0f766e",
    height: 156,
    why: "Оставляем только буквы и цифры, приводим к нижнему регистру и сравниваем строку с перевернутой.",
    input: "A man, a plan, a canal: Panama",
    output: "yes",
    code: `s = input().lower()

clean = ""

for ch in s:
    if ch.isalnum():
        clean += ch

print("yes" if clean == clean[::-1] else "no")`
  },
  {
    topic: "Строки",
    title: "Самое частое слово",
    level: "middle",
    icon: "txt",
    accent: "#2563eb",
    height: 174,
    why: "Словарь хранит количество каждого слова, а max выбирает слово с самой большой частотой.",
    input: "cat dog cat bird dog cat",
    output: "cat",
    code: `words = input().split()
freq = {}

for word in words:
    freq[word] = freq.get(word, 0) + 1

answer = max(freq, key=freq.get)

print(answer)`
  },
  {
    topic: "Словари",
    title: "Частотный словарь чисел",
    level: "base",
    icon: "{}",
    accent: "#7c3aed",
    height: 142,
    why: "Ключ словаря - число, значение - сколько раз оно встретилось.",
    input: "1 2 1 3 2 1",
    output: "1: 3\\n2: 2\\n3: 1",
    code: `nums = list(map(int, input().split()))
count = {}

for x in nums:
    count[x] = count.get(x, 0) + 1

for key in sorted(count):
    print(f"{key}: {count[key]}")`
  },
  {
    topic: "Словари",
    title: "Две суммы",
    level: "middle",
    icon: "2Σ",
    accent: "#db2777",
    height: 190,
    why: "Пока идем по массиву, храним уже встреченные числа. Для x ищем target - x.",
    input: "5\\n2 7 11 15 1\\n9",
    output: "1 2",
    code: `n = int(input())
nums = list(map(int, input().split()))
target = int(input())

seen = {}

for i in range(n):
    need = target - nums[i]

    if need in seen:
        print(seen[need] + 1, i + 1)
        break

    seen[nums[i]] = i`
  },
  {
    topic: "Сортировки",
    title: "Сортировка выбором",
    level: "middle",
    icon: "↧",
    accent: "#ea580c",
    height: 196,
    why: "На каждой позиции ищем минимальный элемент в хвосте массива и меняем местами.",
    input: "5\\n5 2 4 1 3",
    output: "1 2 3 4 5",
    code: `n = int(input())
a = list(map(int, input().split()))

for i in range(n):
    min_i = i

    for j in range(i + 1, n):
        if a[j] < a[min_i]:
            min_i = j

    a[i], a[min_i] = a[min_i], a[i]

print(*a)`
  },
  {
    topic: "Сортировки",
    title: "Слияние двух отсортированных массивов",
    level: "middle",
    icon: "⇄",
    accent: "#16a34a",
    height: 208,
    why: "Два индекса идут по двум массивам. Каждый раз берем меньший текущий элемент.",
    input: "3\\n1 4 8\\n4\\n2 3 6 9",
    output: "1 2 3 4 6 8 9",
    code: `n = int(input())
a = list(map(int, input().split()))
m = int(input())
b = list(map(int, input().split()))

i = j = 0
res = []

while i < n and j < m:
    if a[i] <= b[j]:
        res.append(a[i])
        i += 1
    else:
        res.append(b[j])
        j += 1

res += a[i:] + b[j:]

print(*res)`
  },
  {
    topic: "Два указателя",
    title: "Пара с заданной суммой",
    level: "middle",
    icon: "⇢⇠",
    accent: "#0891b2",
    height: 176,
    why: "Для отсортированного массива левый и правый указатели сходятся к ответу.",
    input: "6\\n1 2 4 6 8 10\\n14",
    output: "4 10",
    code: `n = int(input())
a = list(map(int, input().split()))
target = int(input())

l = 0
r = n - 1

while l < r:
    s = a[l] + a[r]

    if s == target:
        print(a[l], a[r])
        break
    elif s < target:
        l += 1
    else:
        r -= 1`
  },
  {
    topic: "Два указателя",
    title: "Самый длинный отрезок с суммой не больше k",
    level: "hard",
    icon: "[]",
    accent: "#b91c1c",
    height: 218,
    why: "Правый указатель расширяет окно, левый сдвигается, когда сумма стала слишком большой.",
    input: "6 7\\n2 1 3 2 4 1",
    output: "4",
    code: `n, k = map(int, input().split())
a = list(map(int, input().split()))

l = 0
current = 0
answer = 0

for r in range(n):
    current += a[r]

    while current > k:
        current -= a[l]
        l += 1

    answer = max(answer, r - l + 1)

print(answer)`
  },
  {
    topic: "Рекурсия",
    title: "Факториал",
    level: "base",
    icon: "!",
    accent: "#ca8a04",
    height: 134,
    why: "База рекурсии останавливает вызовы, а шаг уменьшает задачу на единицу.",
    input: "5",
    output: "120",
    code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

n = int(input())

print(factorial(n))`
  },
  {
    topic: "Рекурсия",
    title: "Генерация всех двоичных строк",
    level: "hard",
    icon: "01",
    accent: "#111827",
    height: 204,
    why: "На каждом шаге выбираем 0 или 1, пока строка не станет длины n.",
    input: "3",
    output: "000\\n001\\n010\\n011\\n100\\n101\\n110\\n111",
    code: `n = int(input())

def generate(s):
    if len(s) == n:
        print(s)
        return

    generate(s + "0")
    generate(s + "1")

generate("")`
  },
  {
    topic: "Линейный поиск",
    title: "Найти индекс элемента",
    level: "base",
    icon: "⌕",
    accent: "#3478f6",
    height: 154,
    why: "Идем по массиву слева направо. Как только нашли target, сразу возвращаем индекс.",
    input: "5\\n4 8 15 16 23\\n15",
    output: "2",
    code: `n = int(input())
arr = list(map(int, input().split()))
target = int(input())

def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

print(linear_search(arr, target))`
  },
  {
    topic: "Линейный поиск",
    title: "Минимум и максимум за один проход",
    level: "base",
    icon: "↕",
    accent: "#15a889",
    height: 176,
    why: "Один цикл одновременно обновляет минимум и максимум, поэтому не нужны два отдельных прохода.",
    input: "6\\n8 3 10 -2 7 1",
    output: "-2\\n10",
    code: `n = int(input())
arr = list(map(int, input().split()))

def find_min_max(arr):
    minValue = arr[0]
    maxValue = arr[0]

    for num in arr:
        if num < minValue:
            minValue = num
        if num > maxValue:
            maxValue = num

    return minValue, maxValue

minValue, maxValue = find_min_max(arr)

print(minValue)
print(maxValue)`
  },
  {
    topic: "Линейный поиск",
    title: "Минимальный повторяющийся элемент",
    level: "middle",
    icon: "x2",
    accent: "#7c3aed",
    height: 188,
    why: "Сначала считаем частоты через словарь, потом среди элементов с частотой от 2 выбираем минимум.",
    input: "7\\n5 1 3 5 2 3 4",
    output: "3",
    code: `n = int(input())
arr = list(map(int, input().split()))

count = {}
answer = []

for num in arr:
    if num in count:
        count[num] += 1
    else:
        count[num] = 1

for num in count:
    if count[num] >= 2:
        answer.append(num)

if len(answer) == 0:
    print("NO")
else:
    print(min(answer))`
  },
  {
    topic: "Линейный поиск",
    title: "Количество локальных минимумов",
    level: "middle",
    icon: "∨",
    accent: "#f7bd38",
    height: 142,
    why: "Проверяем только элементы с двумя соседями: текущий должен быть меньше левого и правого.",
    input: "6\\n5 2 4 1 3 0",
    output: "2",
    code: `n = int(input())
a = list(map(int, input().split()))

count = 0

for i in range(1, n - 1):
    if a[i - 1] > a[i] and a[i] < a[i + 1]:
        count += 1

print(count)`
  },
  {
    topic: "Линейный поиск",
    title: "Самый частый элемент через вложенные циклы",
    level: "middle",
    icon: "max",
    accent: "#e9474f",
    height: 204,
    why: "Для каждого элемента заново считаем, сколько раз он встречается. Это простой, но медленный O(n²) способ.",
    input: "6\\n2 5 2 3 5 5",
    output: "5",
    code: `n = int(input())
arr = list(map(int, input().split()))

def find_most_frequent_element(arr):
    mostFrequentElement = arr[0]
    maxCount = 0

    for i in arr:
        count = 0

        for j in arr:
            if i == j:
                count += 1

        if count > maxCount:
            maxCount = count
            mostFrequentElement = i

    return mostFrequentElement

print(find_most_frequent_element(arr))`
  }
];

const levelLabels = {
  all: "Все",
  base: "База",
  middle: "Средне",
  hard: "Сложно"
};

const state = {
  topic: "Все",
  level: "all",
  query: "",
  done: new Set(JSON.parse(localStorage.getItem("algoPinsDone") || "[]"))
};

const catalog = document.querySelector("#catalog");
const topicNav = document.querySelector("#topicNav");
const searchInput = document.querySelector("#searchInput");
const levelFilters = document.querySelector("#levelFilters");
const modal = document.querySelector("#lessonModal");
const modalContent = document.querySelector("#modalContent");
const totalCount = document.querySelector("#totalCount");
const doneCount = document.querySelector("#doneCount");
const phoneTopic = document.querySelector("#phoneTopic");
const phoneTask = document.querySelector("#phoneTask");
const phoneCode = document.querySelector("#phoneCode");

function lessonId(lesson) {
  return `${lesson.topic}-${lesson.title}`;
}

function saveDone() {
  localStorage.setItem("algoPinsDone", JSON.stringify([...state.done]));
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function shortCode(code) {
  return code.split("\\n").slice(0, 10).join("\\n");
}

function getFilteredLessons() {
  const query = state.query.trim().toLowerCase();
  return lessons.filter((lesson) => {
    const topicOk = state.topic === "Все" || lesson.topic === state.topic;
    const levelOk = state.level === "all" || lesson.level === state.level;
    const haystack = `${lesson.topic} ${lesson.title} ${lesson.why} ${lesson.code}`.toLowerCase();
    const queryOk = !query || haystack.includes(query);
    return topicOk && levelOk && queryOk;
  });
}

function renderNav() {
  const topics = ["Все", ...new Set(lessons.map((lesson) => lesson.topic))];
  topicNav.innerHTML = topics.map((topic) => {
    const count = topic === "Все" ? lessons.length : lessons.filter((lesson) => lesson.topic === topic).length;
    return `<button type="button" class="${state.topic === topic ? "active" : ""}" data-topic="${topic}">
      <span>${topic}</span><span>${count}</span>
    </button>`;
  }).join("");
}

function renderFilters() {
  levelFilters.innerHTML = Object.entries(levelLabels).map(([level, label]) => (
    `<button type="button" class="${state.level === level ? "active" : ""}" data-level="${level}">${label}</button>`
  )).join("");
}

function renderCards() {
  const filtered = getFilteredLessons();
  catalog.innerHTML = filtered.map((lesson, index) => {
    const id = lessonId(lesson);
    const isDone = state.done.has(id);
    return `<article class="pin-card" data-id="${escapeHtml(id)}">
      <div class="pin-visual" style="--accent:${lesson.accent};--pin-height:${lesson.height}px">
        <strong>${lesson.icon}</strong>
        <span>${lesson.topic}</span>
      </div>
      <div class="pin-body">
        <div class="pin-meta"><span>${levelLabels[lesson.level]}</span><span>${String(index + 1).padStart(2, "0")}</span></div>
        <h3>${lesson.title}</h3>
        <p>${lesson.why}</p>
        <pre class="code-preview"><code>${escapeHtml(shortCode(lesson.code))}</code></pre>
        <div class="pin-actions">
          <button class="copy-btn" type="button" data-copy="${escapeHtml(id)}">Копировать</button>
          <button class="complete-btn ${isDone ? "done" : ""}" type="button" data-done="${escapeHtml(id)}">${isDone ? "Готово" : "Отметить"}</button>
        </div>
      </div>
    </article>`;
  }).join("");

  if (!filtered.length) {
    catalog.innerHTML = `<article class="pin-card"><div class="pin-body"><h3>Ничего не найдено</h3><p>Попробуй другой фильтр или запрос.</p></div></article>`;
  }
}

function updatePhone(lesson = getFilteredLessons()[0] || lessons[0]) {
  totalCount.textContent = lessons.length;
  doneCount.textContent = state.done.size;
  phoneTopic.textContent = lesson.topic;
  phoneTask.textContent = lesson.title;
  phoneCode.textContent = shortCode(lesson.code);
}

function renderAll() {
  renderNav();
  renderFilters();
  renderCards();
  updatePhone();
}

function openLesson(id) {
  const lesson = lessons.find((item) => lessonId(item) === id);
  if (!lesson) return;
  updatePhone(lesson);
  modalContent.innerHTML = `<section class="lesson-detail">
    <span class="eyebrow">${lesson.topic} · ${levelLabels[lesson.level]}</span>
    <h2>${lesson.title}</h2>
    <p>${lesson.why}</p>
    <div class="lesson-strip">
      <div class="lesson-stat"><span>Ввод</span><strong>${escapeHtml(lesson.input)}</strong></div>
      <div class="lesson-stat"><span>Вывод</span><strong>${escapeHtml(lesson.output)}</strong></div>
      <div class="lesson-stat"><span>Паттерн</span><strong>${lesson.topic}</strong></div>
    </div>
    <pre class="lesson-code"><code>${escapeHtml(lesson.code)}</code></pre>
    <div class="lesson-notes">
      <div><strong>1. Прочитай</strong><p>Пойми, какие переменные меняются в цикле.</p></div>
      <div><strong>2. Прогони</strong><p>Возьми маленький ввод и распиши значения вручную.</p></div>
      <div><strong>3. Повтори</strong><p>Закрой код и напиши решение заново.</p></div>
    </div>
  </section>`;
  modal.showModal();
}

function copyLesson(id) {
  const lesson = lessons.find((item) => lessonId(item) === id);
  if (!lesson) return;
  navigator.clipboard.writeText(lesson.code);
}

function toggleDone(id) {
  if (state.done.has(id)) {
    state.done.delete(id);
  } else {
    state.done.add(id);
  }
  saveDone();
  renderCards();
  updatePhone();
}

topicNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-topic]");
  if (!button) return;
  state.topic = button.dataset.topic;
  renderAll();
});

levelFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  state.level = button.dataset.level;
  renderAll();
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderAll();
});

catalog.addEventListener("click", (event) => {
  const copy = event.target.closest("[data-copy]");
  const done = event.target.closest("[data-done]");
  const card = event.target.closest(".pin-card");

  if (copy) {
    copyLesson(copy.dataset.copy);
    copy.textContent = "Скопировано";
    setTimeout(() => copy.textContent = "Копировать", 900);
    return;
  }

  if (done) {
    toggleDone(done.dataset.done);
    return;
  }

  if (card?.dataset.id) {
    openLesson(card.dataset.id);
  }
});

document.querySelector("#randomCardBtn").addEventListener("click", () => {
  const pool = getFilteredLessons();
  const lesson = pool[Math.floor(Math.random() * pool.length)] || lessons[0];
  openLesson(lessonId(lesson));
});

function drawAmbient() {
  const canvas = document.querySelector("#ambientCanvas");
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  const marks = ["[]", "for", "if", "Σ", "dp", "q", "st", "01"];
  for (let i = 0; i < 36; i += 1) {
    const x = (i * 137) % window.innerWidth;
    const y = (i * 89) % window.innerHeight;
    const w = 54 + (i % 5) * 18;
    const h = 34 + (i % 4) * 10;
    ctx.fillStyle = ["rgba(233,71,79,.12)", "rgba(52,120,246,.12)", "rgba(21,168,137,.12)", "rgba(247,189,56,.13)"][i % 4];
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    ctx.fillStyle = "rgba(21,19,19,.28)";
    ctx.font = "700 14px JetBrains Mono, monospace";
    ctx.fillText(marks[i % marks.length], x + 13, y + 23);
  }
}

window.addEventListener("resize", drawAmbient);
renderAll();
drawAmbient();
