# DROMOS: how many free cars and booked jobs meet at Larnaca Airport?
# Belongs to 14-GROWTH-STRATEGY.md, chapters 3.1 to 3.3. State: 24 December 2026.
# Nothing here is measured. MARKET = our market study (03-COMPETITOR-ANALYSIS.md, chapter 2). ASSUMED = our own estimate.
# After the tests of January put the numbers of the count and of the 20 diaries into the block INPUTS and run it again.
# Run it with: python3 14-free-cars.py   (no other software needed, less than one minute)
# The numbers in the document come from earlier versions of this calculation. They can differ by one percentage point.
import math, random

# ------------------------------------------------------------------ INPUTS (low, middle, high)
TRIPS = (51, 130, 272)               # MARKET: taxi trips a day from Paphos and Limassol TO Larnaca Airport, yearly average
SEASON = dict(Jan=.48, Feb=.47, Mar=.62, Apr=1.01, May=1.12, Aug=1.57)    # MARKET: 1 is an average month
LICENCES = 785                       # MARKET: taxi licences in Paphos and Limassol
PAPHOS = 93 / 260                    # MARKET: share of these trips that belongs to Paphos, the rest is Limassol
NO_OWN_CUSTOMER = (.40, .60, .75)    # ASSUMED: share of these trips after which the driver has no own customer for the way home
TOLD_IN_TIME = (.50, .70, .85)       # ASSUMED: share of these free cars that Dromos hears of in time
TOP, TOP_SHARE = .10, .50            # ASSUMED: one taxi in ten makes half of the trips ("airport drivers")
DAY = (0, 960)                       # ASSUMED: 16 hours, in minutes. Cars and jobs come at random times
ROUNDS = 50000                       # days that are played through. More rounds give steadier results

# ------------------------------------------------------------------ 1. FREE CARS (chapter 3.2)
TOP_CARS = round(LICENCES * TOP)
def free_cars(airport_drivers, others, month, case=1):
    trips = TRIPS[case] * SEASON[month]
    one_top, one_other = trips * TOP_SHARE / TOP_CARS, trips * (1 - TOP_SHARE) / (LICENCES - TOP_CARS)
    return (airport_drivers * one_top + others * one_other) * NO_OWN_CUSTOMER[case] * TOLD_IN_TIME[case]

print('1. FREE CARS A DAY AT LARNACA AIRPORT')
for name, a, b in (('10 airport drivers', 10, 0), ('25 members, 15 airport drivers', 15, 10), ('50 members, 25 airport drivers', 25, 25),
                   ('75 members, 33 airport drivers', 33, 42), ('100 members, 40 airport drivers', 40, 60)):
    print(f'   {name:34}', ' | '.join(f'{m} {free_cars(a, b, m):4.1f}' for m in SEASON), f'| March low {free_cars(a, b, "Mar", 0):.1f}, high {free_cars(a, b, "Mar", 2):.1f}')
average = lambda m, case=1: TRIPS[case] * SEASON[m] / LICENCES * NO_OWN_CUSTOMER[case] * TOLD_IN_TIME[case]
print(f'   {"50 average drivers":34}', ' | '.join(f'{m} {50 * average(m):4.1f}' for m in SEASON))
print('   members needed for 15 free cars a day:')
for m in ('Mar', 'May'):
    print(f'      {m}: average drivers {15 / average(m):.0f} (high case {15 / average(m, 2):.0f}), airport drivers first {15 / free_cars(1, 0, m):.0f} (high case {15 / free_cars(1, 0, m, 2):.0f})')
print(f'      low case in March: all {LICENCES} taxis together give {LICENCES * average("Mar", 0):.0f}')

# ------------------------------------------------------------------ 2. HOW OFTEN CAR AND JOB MEET (chapter 3.1)
# Strict rule: a taxi from Paphos takes only jobs to Paphos, a taxi from Limassol only jobs to Limassol. The car that waits longest gets the job.
dice = random.Random(14)
def number(mean):                                          # the real number changes from day to day around the mean
    limit, k, p = math.exp(-mean), 0, 1.0
    while True:
        p *= dice.random()
        if p <= limit: return k
        k += 1
def one_day(cars, jobs, wait, car_hours=DAY, job_hours=DAY, both_towns=False):
    town = lambda: 'P' if dice.random() < PAPHOS else 'L'
    cs = sorted((dice.uniform(*car_hours), town(), n) for n in range(number(cars)))
    js = sorted((dice.uniform(*job_hours), town()) for _ in range(number(jobs)))
    waiting, i, taken = {'P': [], 'L': []}, 0, []
    for t, to in js:
        while i < len(cs) and cs[i][0] <= t: waiting[cs[i][1]].append(cs[i]); i += 1
        for k in waiting: waiting[k] = [c for c in waiting[k] if c[0] + wait >= t]
        line = to if waiting[to] else ('P' if both_towns and to == 'L' and waiting['P'] else None)
        if line: taken.append(waiting[line].pop(0)[2])
    return taken
def filled(cars, jobs, wait, **more):
    return sum(len(one_day(cars, jobs, wait, **more)) for _ in range(ROUNDS)) / ROUNDS

print('\n2. SHARE OF THE JOBS THAT FIND A DRIVER, drivers wait up to 90 / 120 / 150 minutes')
for cars, jobs in ((5, 5), (6, 6), (10, 10), (15, 10), (20, 20)):
    d = [filled(cars, jobs, w) for w in (90, 120, 150)]
    print(f'   {cars:2} cars, {jobs:2} jobs:', ' / '.join(f'{100 * x / jobs:.0f}' for x in d), 'percent, of the cars', ' / '.join(f'{100 * x / cars:.0f}' for x in d), 'percent')
print(f'   10 cars, 10 jobs, a Paphos taxi may also drive to Limassol (question L1 (c)), 90 minutes: {10 * filled(10, 10, 90, both_towns=True):.0f} percent')
SIX = (300, 660)
print(f'   5 cars, 5 jobs, 90 minutes, both in the same six hours: {20 * filled(5, 5, 90, car_hours=SIX, job_hours=SIX):.0f} percent, only the jobs in these hours: {20 * filled(5, 5, 90, job_hours=SIX):.0f} percent')

# ------------------------------------------------------------------ 3. THE GATES IN THE MODEL (chapter 3.3), drivers wait up to 120 minutes
print('\n3. THE GATES IN THE MODEL, 30 days, drivers wait up to 120 minutes')
for name, a, b, month, jobs in (('phone trial, February', 10, 0, 'Feb', 3), ('gate 4, March', 25, 25, 'Mar', 6), ('gate 5, May', 33, 42, 'May', 11), ('31 August', 40, 60, 'Aug', 16)):
    top, all_cars, runs, got, two = free_cars(a, 0, month), free_cars(a, b, month), 300, 0, 0
    for _ in range(runs):
        count = {}
        for _ in range(30):
            for _ in one_day(all_cars, jobs, 120):
                who = dice.randrange(a) if dice.random() < top / all_cars else a + dice.randrange(b)
                count[who] = count.get(who, 0) + 1
        got += sum(count.values()); two += sum(v > 1 for v in count.values())
    print(f'   {name:22} {all_cars:4.1f} free cars, {jobs:2} jobs a day: {100 * got / runs / 30 / jobs:.0f} percent filled, {got / runs / 30 * 7:.0f} a week, {got / runs:.0f} in 30 days, {two / runs:.0f} drivers with two or more')
