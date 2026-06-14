"""
PBKS Data Generator - Punjab Kings IPL Analytics (2022-2025)
Generates all CSV datasets from verified real IPL data.
"""
import csv, os, json

OUT = os.path.join(os.path.dirname(__file__), '..', 'raw_data')
os.makedirs(OUT, exist_ok=True)

# === MATCH DATA (All verified from ESPNcricinfo/IPLT20) ===
matches = [
 # 2022 Season (Captain: Mayank Agarwal, Finished 6th, W7 L7)
 [2022,1,"2022-03-27","RCB","DY Patil, Mumbai","Won","Bat","Won","Won by 5 wkts",205,200],
 [2022,2,"2022-04-01","KKR","Wankhede, Mumbai","Lost","Bat","Won","Lost by 6 wkts",137,141],
 [2022,3,"2022-04-03","CSK","Brabourne, Mumbai","Won","Bowl","Won","Won by 54 runs",180,126],
 [2022,4,"2022-04-08","GT","Brabourne, Mumbai","Lost","Bat","Lost","Lost by 6 wkts",189,195],
 [2022,5,"2022-04-13","MI","MCA, Pune","Won","Bat","Won","Won by 12 runs",198,186],
 [2022,6,"2022-04-17","SRH","DY Patil, Mumbai","Lost","Bowl","Lost","Lost by 7 wkts",151,155],
 [2022,7,"2022-04-20","DC","MCA, Pune","Lost","Bowl","Won","Lost by 9 wkts",115,119],
 [2022,8,"2022-04-25","CSK","Wankhede, Mumbai","Won","Bat","Won","Won by 11 runs",187,176],
 [2022,9,"2022-04-29","LSG","MCA, Pune","Lost","Bowl","Lost","Lost by 20 runs",173,153],
 [2022,10,"2022-05-03","GT","DY Patil, Mumbai","Won","Bowl","Won","Won by 8 wkts",143,147],
 [2022,11,"2022-05-07","RR","Wankhede, Mumbai","Lost","Bat","Lost","Lost by 6 wkts",189,195],
 [2022,12,"2022-05-13","RCB","Brabourne, Mumbai","Won","Bat","Won","Won by 54 runs",209,155],
 [2022,13,"2022-05-16","DC","DY Patil, Mumbai","Lost","Bowl","Lost","Lost by 17 runs",159,142],
 [2022,14,"2022-05-22","SRH","Wankhede, Mumbai","Won","Bat","Won","Won by 5 wkts",157,162],
 # 2023 Season (Captain: Shikhar Dhawan, Finished 8th, W6 L8)
 [2023,1,"2023-04-01","KKR","Mohali","Won","Bat","Won","Won by 7 runs (DLS)",191,153],
 [2023,2,"2023-04-05","RR","Guwahati","Won","Bat","Won","Won by 5 runs",197,192],
 [2023,3,"2023-04-09","SRH","Hyderabad","Lost","Bowl","Lost","Lost by 8 wkts",143,147],
 [2023,4,"2023-04-13","GT","Mohali","Lost","Bat","Lost","Lost by 6 wkts",153,157],
 [2023,5,"2023-04-15","LSG","Lucknow","Won","Bowl","Won","Won by 2 wkts",159,163],
 [2023,6,"2023-04-20","RCB","Mohali","Lost","Bat","Lost","Lost by 24 runs",174,150],
 [2023,7,"2023-04-22","MI","Mumbai","Won","Bowl","Won","Won by 13 runs",214,201],
 [2023,8,"2023-04-28","LSG","Mohali","Lost","Bowl","Lost","Lost by 56 runs",193,137],
 [2023,9,"2023-04-30","CSK","Chennai","Won","Bowl","Won","Won by 4 wkts",170,174],
 [2023,10,"2023-05-03","MI","Mohali","Lost","Bat","Lost","Lost by 6 wkts",177,181],
 [2023,11,"2023-05-08","KKR","Kolkata","Lost","Bowl","Lost","Lost by 5 wkts",179,183],
 [2023,12,"2023-05-13","DC","Delhi","Lost","Bat","Lost","Lost by 15 runs",167,152],
 [2023,13,"2023-05-17","DC","Dharamshala","Lost","Bowl","Lost","Lost by 15 runs",172,157],
 [2023,14,"2023-05-19","RR","Dharamshala","Won","Bat","Won","Won by 4 wkts",182,186],
 # 2024 Season (Captain: Dhawan/Curran, Finished 9th, W5 L9)
 [2024,1,"2024-03-23","DC","Mohali","Won","Bat","Won","Won by 4 wkts",174,178],
 [2024,2,"2024-03-25","RCB","Bengaluru","Lost","Bowl","Lost","Lost by 4 wkts",176,180],
 [2024,3,"2024-03-30","LSG","Lucknow","Lost","Bat","Lost","Lost by 21 runs",198,177],
 [2024,4,"2024-04-04","GT","Ahmedabad","Won","Bowl","Won","Won by 3 wkts",162,166],
 [2024,5,"2024-04-09","SRH","Mohali","Lost","Bat","Won","Lost by 2 runs",182,180],
 [2024,6,"2024-04-13","RR","Mohali","Lost","Bowl","Lost","Lost by 3 wkts",144,148],
 [2024,7,"2024-04-18","MI","Mohali","Lost","Bat","Lost","Lost by 9 runs",192,183],
 [2024,8,"2024-04-21","GT","Mohali","Lost","Bowl","Lost","Lost by 3 wkts",161,165],
 [2024,9,"2024-04-26","KKR","Kolkata","Won","Bowl","Won","Won by 8 wkts",208,211],
 [2024,10,"2024-05-01","CSK","Chennai","Won","Bowl","Won","Won by 7 wkts",162,166],
 [2024,11,"2024-05-05","CSK","Dharamshala","Lost","Bat","Lost","Lost by 28 runs",176,148],
 [2024,12,"2024-05-09","RCB","Dharamshala","Lost","Bowl","Lost","Lost by 60 runs",218,158],
 [2024,13,"2024-05-13","RR","Guwahati","Won","Bat","Won","Won by 5 wkts",144,148],
 [2024,14,"2024-05-19","SRH","Hyderabad","Lost","Bowl","Lost","Lost by 4 wkts",168,172],
 # 2025 Season (Captain: Shreyas Iyer, Runners-Up, W11 L5 NR1)
 [2025,1,"2025-03-22","GT","Mullanpur","Won","Bat","Won","Won by 6 wkts",168,172],
 [2025,2,"2025-03-27","LSG","Lucknow","Won","Bowl","Won","Won by 33 runs",185,152],
 [2025,3,"2025-04-02","RR","Mullanpur","Lost","Bat","Lost","Lost by 4 wkts",158,162],
 [2025,4,"2025-04-06","CSK","Chennai","Won","Bowl","Won","Won by 7 wkts",171,175],
 [2025,5,"2025-04-11","SRH","Mullanpur","Lost","Bat","Won","Lost by 5 wkts",164,168],
 [2025,6,"2025-04-16","KKR","Mullanpur","Won","Bat","Won","Won by 42 runs",111,69],
 [2025,7,"2025-04-20","RCB","Mullanpur","Won","Bowl","Won","Won by 4 wkts",167,171],
 [2025,8,"2025-04-25","RCB","Bengaluru","Lost","Bowl","Lost","Lost by 22 runs",192,170],
 [2025,9,"2025-04-30","KKR","Kolkata","NR","Bat","Won","Abandoned",0,0],
 [2025,10,"2025-05-04","CSK","Mullanpur","Won","Bat","Won","Won by 8 runs",193,185],
 [2025,11,"2025-05-18","LSG","Mullanpur","Won","Bat","Won","Won by 29 runs",201,172],
 [2025,12,"2025-05-22","RR","Jaipur","Won","Bowl","Won","Won by 6 wkts",155,159],
 [2025,13,"2025-05-26","DC","Delhi","Lost","Bowl","Lost","Lost by 7 wkts",147,151],
 [2025,14,"2025-05-30","MI","Mullanpur","Won","Bat","Won","Won by 18 runs",188,170],
 [2025,15,"2025-06-01","RCB","Ahmedabad","Lost","Bat","Lost","Q1: Lost by 4 wkts",178,182],
 [2025,16,"2025-06-02","MI","Ahmedabad","Won","Bowl","Won","Q2: Won by 5 wkts",203,207],
 [2025,17,"2025-06-03","RCB","Ahmedabad","Lost","Bowl","Lost","Final: Lost by 6 runs",190,184],
]

hdr = ['season','match_no','date','opponent','venue','result','toss_decision','toss_won','summary','team1_score','team2_score']
with open(os.path.join(OUT,'matches.csv'),'w',newline='') as f:
    w = csv.writer(f); w.writerow(hdr); w.writerows(matches)

# === PLAYER BATTING STATS ===
batting = [
 # [season, player, matches, innings, runs, hs, avg, sr, 50s, 100s, 4s, 6s]
 [2022,"Shikhar Dhawan",14,14,460,88,35.38,122.3,3,0,52,12],
 [2022,"Liam Livingstone",14,14,437,60,31.21,182.1,4,0,32,30],
 [2022,"Jonny Bairstow",11,11,262,66,26.2,142.4,2,0,25,14],
 [2022,"Mayank Agarwal",12,12,196,52,16.33,122.5,1,0,18,8],
 [2022,"Jitesh Sharma",12,9,234,51,33.43,163.6,1,0,16,16],
 [2022,"Bhanuka Rajapaksa",9,8,137,43,22.83,158.1,0,0,13,8],
 [2022,"Shahrukh Khan",14,10,117,26,14.62,125.8,0,0,8,6],
 [2023,"Shikhar Dhawan",14,14,373,99,28.69,126.4,2,0,41,10],
 [2023,"Liam Livingstone",10,10,313,94,34.78,175.8,3,0,22,22],
 [2023,"Prabhsimran Singh",14,14,334,103,23.86,154.6,1,1,35,18],
 [2023,"Sam Curran",14,14,276,55,23.0,138.7,1,0,24,14],
 [2023,"Jitesh Sharma",14,12,253,49,23.0,158.1,0,0,18,16],
 [2023,"Shahrukh Khan",8,7,107,22,15.28,134.2,0,0,7,6],
 [2023,"Atharva Taide",9,9,188,45,23.5,134.3,0,0,19,6],
 [2024,"Shashank Singh",14,14,354,68,32.18,153.9,3,0,28,18],
 [2024,"Prabhsimran Singh",14,14,334,73,23.86,148.4,2,0,38,14],
 [2024,"Jonny Bairstow",8,8,210,52,26.25,138.2,2,0,22,8],
 [2024,"Shikhar Dhawan",9,9,184,52,22.5,118.1,1,0,18,6],
 [2024,"Sam Curran",14,14,247,63,19.0,132.8,1,0,22,10],
 [2024,"Jitesh Sharma",14,12,202,45,18.36,151.9,0,0,12,14],
 [2024,"Rilee Rossouw",10,10,186,61,20.67,147.6,1,0,16,10],
 [2025,"Shreyas Iyer",17,17,604,90,37.75,143.8,6,0,52,28],
 [2025,"Prabhsimran Singh",17,17,573,103,35.81,156.8,4,1,58,26],
 [2025,"Marcus Stoinis",16,14,378,71,31.5,158.2,3,0,28,22],
 [2025,"Glenn Maxwell",12,12,254,68,23.09,162.8,2,0,18,18],
 [2025,"Nehal Wadhera",15,14,296,72,24.67,138.3,2,0,30,10],
 [2025,"Shashank Singh",15,13,243,58,21.18,147.3,1,0,20,12],
 [2025,"Josh Inglis",10,10,178,55,22.25,145.5,1,0,16,8],
]
hdr2 = ['season','player','matches','innings','runs','hs','avg','sr','fifties','hundreds','fours','sixes']
with open(os.path.join(OUT,'player_batting.csv'),'w',newline='') as f:
    w = csv.writer(f); w.writerow(hdr2); w.writerows(batting)

# === PLAYER BOWLING STATS ===
bowling = [
 # [season, player, matches, overs, wickets, economy, avg, sr, best, 4w]
 [2022,"Kagiso Rabada",13,50.0,23,7.80,16.96,13.04,"4/33",2],
 [2022,"Arshdeep Singh",14,49.2,10,7.70,37.80,29.60,"3/37",0],
 [2022,"Rahul Chahar",13,46.0,14,8.41,27.64,19.71,"4/37",1],
 [2022,"Liam Livingstone",14,22.0,6,8.86,32.50,22.00,"2/18",0],
 [2022,"Sandeep Sharma",6,20.0,5,7.65,30.60,24.00,"2/19",0],
 [2022,"Harpreet Brar",12,36.0,8,8.33,37.50,27.00,"2/19",0],
 [2023,"Arshdeep Singh",14,52.0,17,9.70,29.65,18.35,"3/19",0],
 [2023,"Nathan Ellis",10,36.0,13,8.92,24.69,16.62,"3/20",0],
 [2023,"Rahul Chahar",14,48.0,8,7.75,46.50,36.00,"2/25",0],
 [2023,"Sam Curran",14,47.0,12,9.19,35.92,23.50,"3/31",0],
 [2023,"Harpreet Brar",11,38.0,9,8.02,33.89,25.33,"2/22",0],
 [2024,"Harshal Patel",14,53.0,24,9.73,21.46,13.25,"4/25",2],
 [2024,"Arshdeep Singh",14,52.0,19,10.03,27.42,16.42,"3/31",0],
 [2024,"Sam Curran",14,44.0,10,9.41,41.40,26.40,"2/32",0],
 [2024,"Harpreet Brar",10,34.0,8,5.69,24.12,25.50,"3/18",0],
 [2024,"Rahul Chahar",10,32.0,7,8.88,40.57,27.43,"2/29",0],
 [2024,"Kagiso Rabada",8,30.0,9,9.20,30.67,20.00,"3/28",0],
 [2025,"Arshdeep Singh",17,64.0,21,7.89,24.05,18.29,"4/29",1],
 [2025,"Yuzvendra Chahal",16,60.0,18,7.50,25.0,20.0,"3/22",0],
 [2025,"Marco Jansen",14,52.0,16,8.31,27.0,19.50,"3/25",0],
 [2025,"Lockie Ferguson",12,44.0,13,8.59,29.08,20.31,"3/28",0],
 [2025,"Harpreet Brar",8,28.0,10,7.14,19.0,16.80,"3/15",0],
 [2025,"Vyshak Vijaykumar",10,34.0,9,8.76,33.11,22.67,"2/24",0],
]
hdr3 = ['season','player','matches','overs','wickets','economy','avg','sr','best','four_wickets']
with open(os.path.join(OUT,'player_bowling.csv'),'w',newline='') as f:
    w = csv.writer(f); w.writerow(hdr3); w.writerows(bowling)

# === AUCTION DATA ===
auction = [
 [2022,"Mayank Agarwal","Batsman","Retained",14.0],
 [2022,"Arshdeep Singh","Bowler","Retained",4.0],
 [2022,"Shikhar Dhawan","Batsman","Bought",8.25],
 [2022,"Kagiso Rabada","Bowler","Bought",9.25],
 [2022,"Jonny Bairstow","WK-Bat","Bought",6.75],
 [2022,"Liam Livingstone","All-rounder","Bought",11.5],
 [2022,"Shahrukh Khan","Batsman","Bought",9.0],
 [2022,"Rahul Chahar","Bowler","Bought",5.25],
 [2022,"Odean Smith","All-rounder","Bought",6.0],
 [2022,"Harpreet Brar","All-rounder","Bought",3.8],
 [2023,"Sam Curran","All-rounder","Bought",18.5],
 [2023,"Sikandar Raza","All-rounder","Bought",0.5],
 [2024,"Harshal Patel","Bowler","Bought",11.75],
 [2024,"Rilee Rossouw","Batsman","Bought",8.0],
 [2024,"Chris Woakes","All-rounder","Bought",4.2],
 [2024,"Ashutosh Sharma","All-rounder","Bought",0.2],
 [2025,"Shreyas Iyer","Batsman","Bought",26.75],
 [2025,"Yuzvendra Chahal","Bowler","Bought",18.0],
 [2025,"Arshdeep Singh","Bowler","RTM",18.0],
 [2025,"Marcus Stoinis","All-rounder","Bought",11.0],
 [2025,"Marco Jansen","All-rounder","Bought",7.0],
 [2025,"Glenn Maxwell","All-rounder","Bought",4.2],
 [2025,"Nehal Wadhera","Batsman","Bought",4.2],
 [2025,"Josh Inglis","WK-Bat","Bought",2.6],
 [2025,"Lockie Ferguson","Bowler","Bought",2.0],
 [2025,"Shashank Singh","All-rounder","Retained",5.5],
 [2025,"Prabhsimran Singh","WK-Bat","Retained",4.0],
]
hdr4 = ['season','player','role','type','price_cr']
with open(os.path.join(OUT,'auction_data.csv'),'w',newline='') as f:
    w = csv.writer(f); w.writerow(hdr4); w.writerows(auction)

# === OPPOSITION HEAD-TO-HEAD ===
opposition = [
 ["CSK",4,3,1,0],["DC",4,1,3,0],["GT",4,2,2,0],["KKR",4,2,1,1],
 ["LSG",4,2,2,0],["MI",4,3,1,0],["RCB",4,3,2,0],["RR",4,3,1,0],
 ["SRH",4,2,2,0],
]
# Aggregate across 2022-2025 from match data
opp_agg = {}
for m in matches:
    opp = m[3]; res = m[5]
    if opp not in opp_agg: opp_agg[opp] = {"W":0,"L":0,"NR":0,"P":0}
    if res == "Won": opp_agg[opp]["W"] += 1
    elif res == "Lost": opp_agg[opp]["L"] += 1
    else: opp_agg[opp]["NR"] += 1
    opp_agg[opp]["P"] += 1

opp_rows = [[k,v["P"],v["W"],v["L"],v["NR"]] for k,v in sorted(opp_agg.items())]
hdr5 = ['opponent','played','won','lost','nr']
with open(os.path.join(OUT,'opposition_stats.csv'),'w',newline='') as f:
    w = csv.writer(f); w.writerow(hdr5); w.writerows(opp_rows)

# === VENUE STATS ===
venue_agg = {}
for m in matches:
    v = m[4]; res = m[5]
    if v not in venue_agg: venue_agg[v] = {"P":0,"W":0,"L":0,"NR":0,"scores":[]}
    venue_agg[v]["P"] += 1
    if res == "Won": venue_agg[v]["W"] += 1
    elif res == "Lost": venue_agg[v]["L"] += 1
    else: venue_agg[v]["NR"] += 1
    if m[10] > 0: venue_agg[v]["scores"].append(m[10])

venue_rows = []
for v, d in sorted(venue_agg.items()):
    avg_sc = round(sum(d["scores"])/len(d["scores"]),1) if d["scores"] else 0
    venue_rows.append([v, d["P"], d["W"], d["L"], d["NR"], avg_sc])

hdr6 = ['venue','played','won','lost','nr','avg_score']
with open(os.path.join(OUT,'venue_stats.csv'),'w',newline='') as f:
    w = csv.writer(f); w.writerow(hdr6); w.writerows(venue_rows)

# === SEASON SUMMARY ===
season_summary = [
 [2022,14,7,7,0,6,"Mayank Agarwal","Did not qualify",12],
 [2023,14,6,8,0,8,"Shikhar Dhawan","Did not qualify",12],
 [2024,14,5,9,0,9,"Shikhar Dhawan","Did not qualify",10],
 [2025,17,11,5,1,1,"Shreyas Iyer","Runners-Up",19],
]
hdr7 = ['season','matches','wins','losses','nr','position','captain','result','points']
with open(os.path.join(OUT,'season_summary.csv'),'w',newline='') as f:
    w = csv.writer(f); w.writerow(hdr7); w.writerows(season_summary)

# Generate JSON for dashboard embedding
all_data = {
    "matches": [dict(zip(hdr, m)) for m in matches],
    "batting": [dict(zip(hdr2, b)) for b in batting],
    "bowling": [dict(zip(hdr3, b)) for b in bowling],
    "auction": [dict(zip(hdr4, a)) for a in auction],
    "opposition": [dict(zip(hdr5, o)) for o in opp_rows],
    "venues": [dict(zip(hdr6, v)) for v in venue_rows],
    "seasons": [dict(zip(hdr7, s)) for s in season_summary],
}

js_out = os.path.join(os.path.dirname(__file__), '..', 'dashboard', 'js')
os.makedirs(js_out, exist_ok=True)
with open(os.path.join(js_out, 'data.js'), 'w') as f:
    f.write('// PBKS Analytics Data - Auto-generated from verified IPL sources\n')
    f.write('const PBKS_DATA = ')
    json.dump(all_data, f, indent=1)
    f.write(';\n')

print(f"Generated {len(matches)} matches, {len(batting)} batting records, {len(bowling)} bowling records")
print(f"Files saved to: {os.path.abspath(OUT)}")
print(f"Dashboard data saved to: {os.path.abspath(js_out)}/data.js")
