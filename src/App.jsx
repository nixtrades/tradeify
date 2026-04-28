import React, { useState, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart, ReferenceArea, Cell } from 'recharts';

const RAW_TRADES = [["2023-05-01","1110",-594.0,-567.0],["2023-05-03","1005",-524.8,-510.4],["2023-05-08","1000",-575.4,-550.2],["2023-05-12","1115",967.2,-358.4],["2023-05-15","1110",-518.4,-502.2],["2023-05-17","1040",-534.6,-514.8],["2023-05-18","1030",881.1,-133.2],["2023-05-19","1135",935.1,-470.7],["2023-05-24","1440",-105.7,-446.6],["2023-05-26","1000",910.8,-39.6],["2023-05-31","1130",898.8,-194.6],["2023-06-01","1045",856.8,-86.1],["2023-06-02","1000",406.2,-41.4],["2023-06-05","1335",-562.1,-542.3],["2023-06-08","1045",950.6,-459.2],["2023-06-14","1015",928.8,-351.6],["2023-06-19","1020",-502.0,-466.0],["2023-06-21","1000",911.2,-178.4],["2023-06-22","1010",903.6,-281.7],["2023-06-23","1005",-490.5,-481.5],["2023-06-26","1030",-546.6,-535.8],["2023-06-28","1030",443.6,-115.2],["2023-06-29","1125",-463.8,-458.4],["2023-06-30","1140",-504.7,-492.1],["2023-07-03","1240",-516.0,-498.0],["2023-07-06","1205",-513.0,-504.0],["2023-07-07","1045",-510.6,-499.8],["2023-07-10","1130",-528.8,-514.4],["2023-07-13","0955",-560.3,-536.9],["2023-07-20","1030",867.0,-111.5],["2023-07-26","1135",-524.8,-510.4],["2023-07-27","1225",-548.8,-534.4],["2023-07-28","1115",953.1,-376.2],["2023-07-31","1050",-497.7,-485.1],["2023-08-02","1150",892.0,-164.0],["2023-08-03","1020",-440.4,-433.2],["2023-08-03","1050",-544.8,-530.4],["2023-08-03","1240",911.4,-121.8],["2023-08-04","1000",386.7,-38.4],["2023-08-10","1000",425.6,-65.2],["2023-08-16","1000",-492.6,-481.8],["2023-08-16","1125",-521.0,-503.0],["2023-08-17","1300",-510.6,-499.8],["2023-08-18","1140",-562.1,-542.3],["2023-08-21","1020",-460.5,-451.5],["2023-08-24","0955",-571.2,-549.6],["2023-08-24","1025",394.2,-26.4],["2023-08-25","1025",-442.2,-438.6],["2023-08-28","1255",-524.8,-510.4],["2023-08-30","1020",-438.4,-431.2],["2023-08-30","1230",963.2,-410.4],["2023-08-31","1005",-549.9,-533.7],["2023-09-01","1145",421.6,-281.2],["2023-09-04","1050",558.0,-86.0],["2023-09-06","1225",418.2,-135.9],["2023-09-07","1055",-532.7,-520.1],["2023-09-11","1125",-497.7,-485.1],["2023-09-14","1030",-501.2,-488.6],["2023-09-14","1520",734.3,-275.1],["2023-09-20","1400",866.4,-244.8],["2023-09-21","1035",-563.4,-547.2],["2023-09-21","1315",-497.7,-485.1],["2023-09-22","1015",-512.8,-498.4],["2023-09-27","1200",926.8,-453.6],["2023-09-28","1105",425.6,-439.2],["2023-09-29","1050",-513.0,-504.0],["2023-10-02","1200",-484.8,-479.4],["2023-10-05","1005",947.2,-202.4],["2023-10-06","1100",469.2,-41.4],["2023-10-09","1000",-540.6,-529.8],["2023-10-13","1050",891.2,-294.4],["2023-10-18","1030",-475.5,-466.5],["2023-10-19","1145",-482.4,-475.2],["2023-10-20","1055",954.5,-306.5],["2023-10-23","1055",955.2,-434.4],["2023-10-25","0955",-535.2,-513.6],["2023-10-25","1100",-528.6,-517.8],["2023-10-26","1005",376.2,-27.9],["2023-10-27","1005",-506.4,-499.2],["2023-10-27","1045",-516.8,-502.4],["2023-11-03","1220",912.8,-397.6],["2023-11-06","1020",-500.8,-486.4],["2023-11-08","1440",-315.6,-379.8],["2023-11-09","1005",-536.8,-522.4],["2023-11-09","1050",-553.8,-530.4],["2023-11-13","1005",-536.4,-520.2],["2023-11-16","1035",-474.6,-463.8],["2023-11-20","1010",-566.8,-543.4],["2023-11-20","1300",960.7,-42.9],["2023-11-22","1430",-172.8,-282.9],["2023-11-23","1100",-312.0,-276.0],["2023-11-27","1020",-515.2,-502.6],["2023-11-27","1105",-546.0,-528.0],["2023-11-29","1125",832.0,-104.0],["2023-11-30","1015",-486.4,-479.2],["2023-11-30","1045",919.2,-294.4],["2023-12-06","1005",-528.8,-514.4],["2023-12-06","1500",185.6,-463.2],["2023-12-07","1115",-548.8,-534.4],["2023-12-08","1215",-500.5,-491.5],["2023-12-15","1110",-562.1,-542.3],["2023-12-21","1255",395.6,-347.2],["2023-12-27","1305",-540.6,-529.8],["2023-12-29","1045",898.8,-123.6],["2024-01-03","1100",-460.5,-451.5],["2024-01-04","1110",899.2,-302.4],["2024-01-05","1205",-426.3,-420.9],["2024-01-10","1010",-528.8,-514.4],["2024-01-10","1110",-541.0,-523.0],["2024-01-11","1005",977.4,-163.8],["2024-01-12","1110",-531.9,-515.7],["2024-01-17","1025",-527.4,-511.2],["2024-01-18","1030",-428.4,-421.2],["2024-01-22","1505",266.4,-325.8],["2024-01-26","1020",-556.6,-536.8],["2024-01-31","1305",-478.0,-469.0],["2024-02-01","1050",-460.5,-451.5],["2024-02-01","1200",-518.0,-509.0],["2024-02-05","1015",391.6,-225.2],["2024-02-07","1025",479.5,-61.5],["2024-02-08","1020",-566.8,-543.4],["2024-02-12","1120",888.0,-156.0],["2024-02-14","1050",-465.5,-456.5],["2024-02-19","1135",-472.0,-436.0],["2024-02-21","1030",-512.4,-505.2],["2024-02-22","0950",-533.0,-524.0],["2024-02-22","1000",-540.1,-520.3],["2024-02-28","1030",-553.8,-530.4],["2024-03-01","1225",919.5,-299.0],["2024-03-08","1005",393.6,-89.2],["2024-03-11","1030",-432.4,-425.2],["2024-03-11","1110",-505.5,-496.5],["2024-03-14","1425",-100.2,-271.6],["2024-03-18","1105",-540.1,-520.3],["2024-03-21","1150",-438.4,-431.2],["2024-03-22","1010",-496.8,-482.4],["2024-03-25","1020",895.4,-410.3],["2024-03-27","1430",104.5,-94.0],["2024-04-03","1100",485.7,-150.9],["2024-04-08","1130",-513.9,-497.7],["2024-04-12","1035",944.9,-327.8],["2024-04-15","1055",362.7,-129.9],["2024-04-17","1010",908.4,-139.8],["2024-04-19","1025",943.2,-310.4],["2024-04-22","1000",-490.5,-481.5],["2024-05-01","1035",-503.0,-494.0],["2024-05-02","1005",483.6,-293.2],["2024-05-03","1050",-498.0,-489.0],["2024-05-06","1100",-588.2,-557.6],["2024-05-08","1045",923.3,-149.1],["2024-05-10","1000",-518.4,-502.2],["2024-05-10","1410",-528.8,-514.4],["2024-05-15","1105",922.8,-159.6],["2024-05-16","1045",838.0,-286.0],["2024-05-17","1035",-561.4,-536.2],["2024-05-20","1430",56.4,-442.8],["2024-05-23","1055",881.3,-142.1],["2024-05-29","1430",-112.7,-464.1],["2024-05-30","1310",-474.6,-463.8],["2024-05-31","1020",914.5,-146.5],["2024-06-05","1110",971.4,-37.8],["2024-06-06","1035",-492.6,-481.8],["2024-06-06","1215",936.0,-439.5],["2024-06-07","1040",894.4,-140.8],["2024-06-10","1100",915.2,-374.4],["2024-06-12","1020",951.0,-507.0],["2024-06-13","1220",403.6,-189.2],["2024-06-14","1005",-549.9,-533.7],["2024-06-14","1035",-511.7,-499.1],["2024-06-14","1145",-544.8,-530.4],["2024-06-17","0955",-463.0,-454.0],["2024-06-17","1115",886.8,-39.6],["2024-06-19","1040",-552.0,-516.0],["2024-06-19","1100",-322.0,-286.0],["2024-06-20","1015",899.2,-134.4],["2024-06-21","1010",-483.7,-471.1],["2024-06-21","1055",-500.5,-491.5],["2024-06-24","0950",-452.4,-445.2],["2024-06-24","1330",415.2,-432.9],["2024-06-26","1110",-480.6,-469.8],["2024-06-27","1045",-494.4,-487.2],["2024-06-28","1000",929.0,-58.0],["2024-07-01","1005",-403.8,-398.4],["2024-07-03","1025",-497.7,-485.1],["2024-07-05","1005",-548.8,-534.4],["2024-07-05","1110",969.0,-433.0],["2024-07-10","0950",-561.0,-543.0],["2024-07-11","1015",897.0,-144.0],["2024-07-12","1000",481.6,-59.2],["2024-07-15","1035",958.5,-387.0],["2024-07-17","1005",866.4,-61.8],["2024-07-18","1000",-520.5,-511.5],["2024-07-18","1110",341.8,-249.6],["2024-07-19","1100",-444.3,-438.9],["2024-07-22","1000",-411.3,-405.9],["2024-07-22","1050",-500.5,-491.5],["2024-07-26","1000",-517.8,-512.4],["2024-07-26","1105",-356.2,-352.6],["2024-07-29","1005",-478.0,-469.0],["2024-07-31","1330",-522.6,-511.8],["2024-08-05","1000",319.9,-127.3],["2024-08-08","1025",332.8,-187.6],["2024-08-09","1005",-423.3,-417.9],["2024-08-14","1010",489.5,-271.5],["2024-08-15","1040",927.0,-79.0],["2024-08-19","1025",-496.8,-491.4],["2024-08-21","1000",982.8,-63.6],["2024-08-23","1045",-409.2,-405.6],["2024-08-23","1525",-237.1,-284.8],["2024-08-28","1025",-519.6,-508.8],["2024-08-29","1015",-499.8,-494.4],["2024-08-30","1055",-498.4,-491.2],["2024-08-30","1230",469.2,-215.4],["2024-09-02","1250",-573.3,-549.9],["2024-09-04","1000",-442.4,-435.2],["2024-09-04","1040",904.5,-211.5],["2024-09-05","1000",417.6,-119.2],["2024-09-12","1010",-435.3,-429.9],["2024-09-12","1110",418.2,-344.4],["2024-09-13","1010",-522.2,-509.6],["2024-09-13","1025",-497.7,-485.1],["2024-09-13","1245",-475.5,-466.5],["2024-09-16","1020",-504.6,-493.8],["2024-09-16","1115",-490.8,-485.4],["2024-09-18","1025",-544.8,-530.4],["2024-09-19","1030",937.3,-208.6],["2024-09-23","1215",-502.4,-495.2],["2024-09-25","1130",-477.6,-466.8],["2024-09-27","1025",-519.6,-508.8],["2024-09-27","1105",934.2,-203.4],["2024-10-02","1045",417.6,-421.2],["2024-10-03","1000",971.2,-86.4],["2024-10-10","0955",-457.8,-452.4],["2024-10-14","1015",-501.6,-490.8],["2024-10-18","1015",-522.6,-511.8],["2024-10-21","1015",914.0,-388.0],["2024-10-23","1030",-472.4,-465.2],["2024-10-24","1000",-448.4,-441.2],["2024-10-31","1045",490.2,-144.9],["2024-11-04","1140",-519.6,-508.8],["2024-11-07","1150",908.4,-283.8],["2024-11-08","1030",-536.0,-518.0],["2024-11-11","1030",-546.0,-528.0],["2024-11-11","1300",980.4,-433.8],["2024-11-13","1205",-520.5,-511.5],["2024-11-14","1035",-430.8,-425.4],["2024-11-15","1015",921.6,-299.7],["2024-11-18","1025",371.7,-122.4],["2024-11-20","1005",951.3,-467.6],["2024-11-21","1010",-478.4,-471.2],["2024-11-21","1055",-405.2,-401.6],["2024-11-25","1220",387.8,-134.6],["2024-11-27","1035",917.0,-229.0],["2024-11-28","1130",-562.0,-526.0],["2024-11-29","1110",832.0,-54.0],["2024-12-02","1135",887.4,-286.8],["2024-12-05","1035",-562.1,-542.3],["2024-12-05","1045",-579.7,-549.1],["2024-12-06","1425",304.5,-209.0],["2024-12-09","0955",-516.0,-498.0],["2024-12-09","1105",907.0,-241.5],["2024-12-11","1110",857.4,-43.8],["2024-12-12","1020",-477.6,-466.8],["2024-12-12","1145",-549.9,-533.7],["2024-12-19","1010",-486.4,-479.2],["2024-12-19","1135",-525.3,-519.9],["2024-12-20","1025",382.8,-74.6],["2024-12-23","0955",-512.4,-505.2],["2024-12-26","0950",914.4,-55.8],["2024-12-26","1020",-438.4,-431.2],["2024-12-27","1215",399.8,-186.6],["2024-12-30","1035",-444.4,-437.2],["2025-01-06","1010",-534.6,-523.8],["2025-01-06","1240",-532.4,-525.2],["2025-01-08","1035",-504.2,-500.6],["2025-01-10","1000",405.8,-143.6],["2025-01-13","1110",-469.8,-464.4],["2025-01-15","1015",449.6,-459.2],["2025-01-16","1100",-396.3,-390.9],["2025-01-22","1135",875.4,-151.8],["2025-01-23","1335",895.2,-438.4],["2025-01-24","1000",-515.2,-502.6],["2025-01-27","1030",463.2,-108.9],["2025-01-30","1000",-400.2,-396.6],["2025-01-30","1100",419.7,-371.4],["2025-01-31","1005",399.6,-237.2],["2025-02-03","1020",-462.3,-456.9],["2025-02-06","1035",-468.0,-459.0],["2025-02-07","1200",301.9,-104.8],["2025-02-10","1035",898.8,-40.6],["2025-02-13","1040",929.4,-145.8],["2025-02-14","1030",-504.9,-488.7],["2025-02-20","0950",965.3,-54.6],["2025-02-24","1000",437.7,-21.9],["2025-02-27","1000",486.8,-12.6],["2025-02-28","1020",-418.8,-413.4],["2025-02-28","1030",179.8,-32.6],["2025-03-07","1045",-443.2,-439.6],["2025-03-10","1020",393.8,-253.6],["2025-03-12","1030",493.2,-128.4],["2025-03-13","1015",-437.2,-433.6],["2025-03-14","1135",400.2,-123.9],["2025-03-19","1005",475.6,-129.2],["2025-03-24","1105",425.6,-329.2],["2025-03-26","0955",421.6,-73.2],["2025-03-27","1050",483.6,-125.2],["2025-04-02","1000",-480.5,-471.5],["2025-04-02","1005",-378.2,-374.6],["2025-04-02","1120",859.5,-126.5],["2025-04-07","1000",425.9,-88.8],["2025-04-10","1030",-407.2,-403.6],["2025-04-11","1030",-353.2,-349.6],["2025-04-16","1020",-470.4,-463.2],["2025-04-17","1030",869.5,-146.5],["2025-04-21","1000",370.2,-36.9],["2025-04-25","1020",-489.3,-483.9],["2025-04-28","1120",455.7,-453.9],["2025-04-30","1000",-409.8,-404.4],["2025-05-01","1055",919.8,-352.1],["2025-05-05","1205",461.6,-77.2],["2025-05-07","1405",452.7,-467.4],["2025-05-08","1120",-485.5,-476.5],["2025-05-09","1035",962.0,-69.0],["2025-05-21","1000",935.1,-385.2],["2025-05-23","1055",-411.3,-405.9],["2025-05-28","1425",-32.4,-183.2],["2025-05-29","0950",-500.5,-491.5],["2025-06-05","1020",-498.4,-491.2],["2025-06-09","0955",-579.0,-552.0],["2025-06-09","1030",974.0,-103.0],["2025-06-11","1105",-516.0,-498.0],["2025-06-13","1030",-468.0,-459.0],["2025-06-18","1020",870.8,-327.6],["2025-06-19","1050",-483.7,-471.1],["2025-06-26","1120",941.2,-406.9],["2025-07-02","1025",947.2,-98.4],["2025-07-03","1010",919.8,-100.1],["2025-07-04","1115",-593.6,-564.8],["2025-07-09","1025",-544.8,-530.4],["2025-07-10","1005",962.4,-220.8],["2025-07-11","1110",-480.6,-469.8],["2025-07-14","1205",971.6,-228.2],["2025-07-16","1110",-500.4,-493.2],["2025-07-17","1000",954.2,-166.4],["2025-07-21","1425",404.4,-250.8],["2025-07-23","1055",-477.6,-466.8],["2025-07-25","1205",899.0,-258.0],["2025-07-30","1110",-536.8,-522.4],["2025-08-01","1000",371.7,-269.4],["2025-08-06","1020",-463.8,-458.4],["2025-08-06","1130",962.0,-201.5],["2025-08-07","1005",-523.0,-514.0],["2025-08-07","1100",482.0,-311.5],["2025-08-11","1000",-512.8,-498.4],["2025-08-14","1125",-498.6,-487.8],["2025-08-15","1000",-442.8,-437.4],["2025-08-18","1330",-522.9,-506.7],["2025-08-20","0950",463.6,-13.2],["2025-08-21","1000",-526.4,-519.2],["2025-08-21","1110",-522.6,-511.8],["2025-08-22","1440",228.9,-9.8],["2025-08-25","1120",932.4,-190.8],["2025-08-29","1000",449.6,-273.2],["2025-09-01","1105",348.0,-126.0],["2025-09-03","1040",409.6,-109.2],["2025-09-04","1025",-482.4,-475.2],["2025-09-08","1225",-528.6,-517.8],["2025-09-11","1050",-594.0,-567.0],["2025-09-12","1055",928.4,-173.8],["2025-09-15","1150",969.0,-183.0],["2025-09-18","1020",907.2,-38.4],["2025-09-22","1045",889.0,-478.0],["2025-09-24","1000",-529.2,-516.6],["2025-09-24","1130",879.0,-343.0],["2025-09-25","1135",939.2,-370.4],["2025-09-26","1040",-531.6,-520.8],["2025-09-29","1110",-532.7,-520.1],["2025-10-01","1015",-411.2,-407.6],["2025-10-01","1135",881.3,-72.1],["2025-10-02","1125",-532.8,-518.4],["2025-10-03","1120",-497.7,-485.1],["2025-10-08","1010",937.3,-282.1],["2025-10-09","1040",904.0,-43.0],["2025-10-13","1020",-442.4,-435.2],["2025-10-16","1040",903.2,-110.4],["2025-10-17","1010",330.8,-297.6],["2025-10-20","1045",947.2,-70.4],["2025-10-22","1120",487.2,-405.9],["2025-10-23","1015",-503.0,-494.0],["2025-10-24","1050",-556.6,-536.8],["2025-10-27","1505",731.4,-238.8],["2025-10-29","1000",-540.8,-526.4],["2025-11-05","1005",340.8,-38.6],["2025-11-06","1000",387.8,-45.6],["2025-11-10","1040",-477.6,-466.8],["2025-11-10","1140",947.8,-208.6],["2025-11-12","1010",-498.3,-492.9],["2025-11-12","1110",562.2,-212.4],["2025-11-13","1115",447.6,-303.2],["2025-11-17","1000",-426.3,-420.9],["2025-11-21","0955",-434.2,-430.6],["2025-11-21","1135",-329.6,-327.8],["2025-11-26","1035",-411.3,-405.9],["2025-12-01","1030",-456.4,-449.2],["2025-12-03","1425",452.7,-347.4],["2025-12-05","1010",417.6,-239.2],["2025-12-11","1020",-433.2,-429.6],["2025-12-12","0950",-510.4,-503.2],["2025-12-12","1005",431.7,-81.9],["2025-12-17","1040",433.2,-56.4],["2025-12-18","1205",-474.4,-467.2],["2026-01-02","1020",405.8,-14.6],["2026-01-07","1240",929.5,-204.0],["2026-01-08","1005",-476.4,-469.2],["2026-01-09","1150",967.0,-19.0],["2026-01-12","1045",-539.7,-527.1],["2026-01-12","1210",1594.0,-278.0],["2026-01-14","1010",-520.5,-511.5],["2026-01-14","1040",439.6,-185.2],["2026-01-15","1100",-510.4,-503.2],["2026-01-16","1015",902.0,-31.5],["2026-01-19","1110",943.2,-474.4],["2026-01-21","0955",938.4,-106.8],["2026-01-22","1110",-353.2,-349.6],["2026-01-23","1030",912.0,-121.5],["2026-01-28","1150",989.4,-409.8],["2026-01-30","1035",-433.8,-428.4],["2026-02-04","1100",434.8,-441.6],["2026-02-05","1120",-291.1,-289.3],["2026-02-09","1015",467.6,-41.2],["2026-02-11","1010",361.8,-154.6],["2026-02-12","1005",433.2,-260.4],["2026-02-13","1145",339.8,-224.6],["2026-02-16","1050",-545.6,-525.8],["2026-02-18","1000",344.8,-16.6],["2026-02-19","1140",-372.2,-368.6],["2026-02-20","1045",493.2,-345.9],["2026-02-23","1050",930.3,-439.6],["2026-02-25","1055",-525.5,-516.5],["2026-02-27","1205",429.8,-311.6],["2026-03-02","0950",-478.8,-473.4],["2026-03-02","1140",449.7,-401.4],["2026-03-04","1020",427.2,-233.4],["2026-03-05","1000",374.7,-140.4],["2026-03-06","1150",494.8,-154.6],["2026-03-09","1110",413.7,-42.9],["2026-03-11","1125",454.2,-431.4],["2026-03-13","1055",403.2,-15.9],["2026-03-16","1030",-474.4,-467.2],["2026-03-18","1025",452.7,-198.9],["2026-03-19","1130",-389.2,-385.6],["2026-03-23","1020",342.8,-203.6],["2026-03-25","0950",482.0,-34.0],["2026-03-27","1320",397.8,-346.6],["2026-03-30","1100",-505.5,-496.5],["2026-04-02","1005",334.8,-42.6],["2026-04-08","1045",425.7,-162.9],["2026-04-13","1225",437.8,-174.6],["2026-04-15","1020",912.6,-416.7],["2026-04-16","1010",-417.2,-413.6],["2026-04-20","1050",884.5,-134.0],["2026-04-22","1030",954.8,-37.1],["2026-04-23","1120",863.4,-16.8],["2026-04-24","1010",-511.8,-506.4]];

// Tradeify Lightning Funded 50K rules (April 2026)
const RULES = {
  startBal: 50000,
  initDD: 2000,
  dll: 1250,
  lockBal: 52100,
  lockedFloor: 50100,
  payoutTargetBal: 53000,
  minPayout: 1000,
  payoutCap: 2000,
  profitSplit: 0.90,
  acctCost: 295,
  consistencyFirst: 0.20,
  consistencySecond: 0.25,
  consistencyThird: 0.30,
};

function simulate(mult) {
  const trades = RAW_TRADES.map(t => ({
    date: t[0],
    time: t[1],
    pnl: t[2] * mult,
    ae: t[3] * mult,
  }));

  // Group trades by date in chronological order
  const byDate = {};
  for (const t of trades) {
    if (!byDate[t.date]) byDate[t.date] = [];
    byDate[t.date].push(t);
  }
  const dates = Object.keys(byDate).sort();
  for (const d of dates) byDate[d].sort((a, b) => a.time.localeCompare(b.time));

  let balance = RULES.startBal;
  let floor = RULES.startBal - RULES.initDD;
  let locked = false;
  let profitSinceLastPayout = 0;
  let bestDaySinceLastPayout = 0;
  let payoutsThisAccount = 0;

  let softLocks = 0, hardBlows = 0, totalPnl = 0, nAccounts = 1, nPayouts = 0, totalPayoutCash = 0;
  const daily = []; // { date, pnl, balance, floor, payout, hardBlow, softLock, accountId, hwm }
  const blowDates = [];
  let runningHWM = RULES.startBal;
  let accountStartIdx = 0;
  let worstDrawdown = 0;
  let currentDrawdown = 0;

  for (const d of dates) {
    const dayTrades = byDate[d];
    let intradayPnl = 0;
    let softLocked = false;
    let hardBlew = false;

    for (const t of dayTrades) {
      if (intradayPnl <= -RULES.dll) { softLocked = true; break; }
      const dipEquity = balance + t.ae;
      if (dipEquity <= floor) { hardBlew = true; break; }
      balance += t.pnl;
      intradayPnl += t.pnl;
      totalPnl += t.pnl;
      if (balance <= floor) { hardBlew = true; break; }
    }

    if (softLocked) softLocks++;

    if (hardBlew) {
      hardBlows++;
      blowDates.push(d);
      daily.push({
        date: d, pnl: intradayPnl, balance: floor, floor: floor,
        payout: 0, hardBlow: true, softLock: softLocked,
        accountId: nAccounts, hwm: runningHWM,
      });
      // Reset
      balance = RULES.startBal;
      floor = RULES.startBal - RULES.initDD;
      locked = false;
      profitSinceLastPayout = 0;
      bestDaySinceLastPayout = 0;
      payoutsThisAccount = 0;
      runningHWM = RULES.startBal;
      nAccounts++;
      currentDrawdown = 0;
      continue;
    }

    profitSinceLastPayout += intradayPnl;
    if (intradayPnl > bestDaySinceLastPayout) bestDaySinceLastPayout = intradayPnl;

    // EOD floor update
    if (!locked) {
      if (balance >= RULES.lockBal) {
        floor = RULES.lockedFloor;
        locked = true;
      } else {
        const newFloor = balance - RULES.initDD;
        if (newFloor > floor) floor = newFloor;
      }
    }

    // HWM tracking
    if (balance > runningHWM) runningHWM = balance;
    currentDrawdown = runningHWM - balance;
    if (currentDrawdown > worstDrawdown) worstDrawdown = currentDrawdown;

    // Payout checks
    let payoutAmt = 0;
    if (payoutsThisAccount === 0 && balance >= RULES.payoutTargetBal) {
      const consistency = profitSinceLastPayout > 0 ? bestDaySinceLastPayout / profitSinceLastPayout : 1;
      if (consistency <= RULES.consistencyFirst) {
        payoutAmt = Math.min(RULES.payoutCap, profitSinceLastPayout);
        if (payoutAmt >= RULES.minPayout) {
          balance -= payoutAmt;
          totalPayoutCash += payoutAmt * RULES.profitSplit;
          nPayouts++;
          payoutsThisAccount++;
          profitSinceLastPayout = 0;
          bestDaySinceLastPayout = 0;
        } else {
          payoutAmt = 0;
        }
      }
    } else if (payoutsThisAccount >= 1 && balance >= 51000 && profitSinceLastPayout >= RULES.minPayout) {
      const consistency = profitSinceLastPayout > 0 ? bestDaySinceLastPayout / profitSinceLastPayout : 1;
      const threshold = payoutsThisAccount === 1 ? RULES.consistencySecond : RULES.consistencyThird;
      if (consistency <= threshold) {
        payoutAmt = Math.min(RULES.payoutCap, profitSinceLastPayout, balance - 51000);
        if (payoutAmt >= RULES.minPayout) {
          balance -= payoutAmt;
          totalPayoutCash += payoutAmt * RULES.profitSplit;
          nPayouts++;
          payoutsThisAccount++;
          profitSinceLastPayout = 0;
          bestDaySinceLastPayout = 0;
        } else {
          payoutAmt = 0;
        }
      }
    }

    daily.push({
      date: d, pnl: intradayPnl, balance, floor, payout: payoutAmt,
      hardBlow: false, softLock: softLocked, accountId: nAccounts, hwm: runningHWM,
    });
  }

  const totalAcctCost = nAccounts * RULES.acctCost;
  const netCash = totalPayoutCash - totalAcctCost;

  // Compute monthly P&L (using actual realized day pnl, including post-blow resets)
  const monthly = {};
  for (const d of daily) {
    const ym = d.date.substring(0, 7);
    if (!monthly[ym]) monthly[ym] = { month: ym, pnl: 0, days: 0, blows: 0 };
    monthly[ym].pnl += d.pnl;
    monthly[ym].days++;
    if (d.hardBlow) monthly[ym].blows++;
  }
  const monthlyArr = Object.values(monthly);

  // Worst day, best day
  let worstDay = { date: null, pnl: 0 }, bestDay = { date: null, pnl: 0 };
  for (const d of daily) {
    if (d.pnl < worstDay.pnl) worstDay = { date: d.date, pnl: d.pnl };
    if (d.pnl > bestDay.pnl) bestDay = { date: d.date, pnl: d.pnl };
  }

  return {
    mult,
    riskPerTrade: 511 * mult,
    totalPnl,
    softLocks,
    hardBlows,
    nAccounts,
    nPayouts,
    totalPayoutCash,
    totalAcctCost,
    netCash,
    daily,
    monthlyArr,
    worstDay,
    bestDay,
    blowDates,
    worstDrawdown,
  };
}

// Pre-computed risk-table data
const RISK_TABLE_MULTS = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

function fmt(n, dec = 0) {
  if (n === null || n === undefined || isNaN(n)) return '—';
  const r = dec === 0 ? Math.round(n) : Number(n.toFixed(dec));
  return r.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function fmtDollar(n, dec = 0) {
  if (n === null || n === undefined || isNaN(n)) return '—';
  const sign = n < 0 ? '-' : '';
  return sign + '$' + fmt(Math.abs(n), dec);
}

export default function TradeifyDashboard() {
  const [mult, setMult] = useState(1.0);
  const sim = useMemo(() => simulate(mult), [mult]);

  const riskTable = useMemo(() => RISK_TABLE_MULTS.map(m => simulate(m)), []);

  const equityChartData = useMemo(() => {
    return sim.daily.map((d, i) => ({
      date: d.date,
      i,
      balance: d.hardBlow ? null : d.balance,
      floor: d.floor,
      hwm: d.hwm,
      hardBlow: d.hardBlow,
      payout: d.payout > 0 ? d.balance + d.payout : null,
    }));
  }, [sim]);

  const monthlyChartData = useMemo(() => {
    return sim.monthlyArr.map(m => ({ ...m, pnlAbs: Math.abs(m.pnl) }));
  }, [sim]);

  // Recent year stats
  const recentYearStart = '2025-05';
  const recentYear = sim.daily.filter(d => d.date >= recentYearStart);
  const recentPnl = recentYear.reduce((s, d) => s + d.pnl, 0);
  const recentBlows = recentYear.filter(d => d.hardBlow).length;
  const recentPayouts = recentYear.filter(d => d.payout > 0).length;
  const recentPayoutCash = recentYear.reduce((s, d) => s + d.payout * RULES.profitSplit, 0);

  const recommendation = (() => {
    // Find best by net cash
    let best = riskTable[0];
    for (const r of riskTable) if (r.netCash > best.netCash) best = r;
    return best;
  })();

  return (
    <div className="min-h-screen w-full bg-stone-50 text-stone-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Geist:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'Instrument Serif', serif; font-weight: 400; }
        .font-body { font-family: 'Geist', system-ui, sans-serif; }
        .font-num { font-family: 'JetBrains Mono', monospace; font-feature-settings: 'tnum' 1; }
        .grain { background-image: radial-gradient(circle at 1px 1px, rgba(0,0,0,.04) 1px, transparent 0); background-size: 8px 8px; }
      `}</style>

      <div className="font-body">
        {/* Header */}
        <header className="border-b border-stone-200 bg-white">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-baseline justify-between flex-wrap gap-3">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-stone-500 mb-1">N4A ORB v24.6 · MNQ1!</div>
                <h1 className="font-display text-4xl text-stone-900 leading-none">Tradeify Lightning <span className="italic text-stone-400">50K</span> Risk Lab</h1>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div>
                  <div className="text-xs text-stone-500">Backtest period</div>
                  <div className="font-num text-stone-900">May '23 → Apr '26</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500">Total trades</div>
                  <div className="font-num text-stone-900">{RAW_TRADES.length}</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500">Win rate</div>
                  <div className="font-num text-stone-900">47.0%</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Risk Slider Control Bar */}
        <div className="sticky top-0 z-20 bg-stone-900 text-white border-b border-stone-800">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Risk per trade</span>
                <span className="font-num text-2xl tabular-nums">${fmt(sim.riskPerTrade, 0)}</span>
              </div>
              <div className="flex-1 min-w-[200px]">
                <input
                  type="range"
                  min="0.3" max="2.0" step="0.05"
                  value={mult}
                  onChange={e => setMult(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-num mt-1">
                  <span>0.3x ($153)</span>
                  <span>1.0x ($511)</span>
                  <span>2.0x ($1,022)</span>
                </div>
              </div>
              <div className="flex gap-2">
                {[0.5, 0.75, 1.0, 1.25, 1.5].map(m => (
                  <button
                    key={m}
                    onClick={() => setMult(m)}
                    className={"px-3 py-1.5 text-xs font-num rounded border " + (Math.abs(mult - m) < 0.001 ? "bg-amber-400 text-stone-900 border-amber-400" : "border-stone-700 text-stone-300 hover:border-stone-500")}
                  >
                    {m}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* KPI cards */}
        <section className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <KPI label="Net cash to you" sub="payouts (90%) − account costs" value={fmtDollar(sim.netCash)} accent={sim.netCash >= 0 ? "emerald" : "rose"} />
            <KPI label="Hard blows" sub={`${sim.nAccounts} accounts used`} value={sim.hardBlows} accent="rose" />
            <KPI label="Payouts received" sub={`${fmtDollar(sim.totalPayoutCash)} cash`} value={sim.nPayouts} accent="amber" />
            <KPI label="Worst day" sub={sim.worstDay.date || ""} value={fmtDollar(sim.worstDay.pnl)} accent="rose" />
            <KPI label="Total P&L (gross)" sub="sum of all closed trades" value={fmtDollar(sim.totalPnl)} accent="emerald" />
          </div>
        </section>

        {/* Main equity curve */}
        <section className="max-w-7xl mx-auto px-6 pb-6">
          <div className="bg-white border border-stone-200 rounded-lg p-5">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="font-display text-2xl">Account equity, drawdown floor & blow events</h2>
              <div className="text-xs text-stone-500">
                <span className="inline-block w-3 h-0.5 bg-stone-900 align-middle mr-1"></span> equity
                <span className="inline-block w-3 h-0.5 bg-rose-400 align-middle ml-3 mr-1"></span> trailing floor
                <span className="inline-block w-2 h-2 bg-rose-600 rounded-full align-middle ml-3 mr-1"></span> account blew
                <span className="inline-block w-2 h-2 bg-emerald-500 align-middle ml-3 mr-1"></span> payout
              </div>
            </div>
            <ResponsiveContainer width="100%" height={360}>
              <LineChart data={equityChartData} margin={{ top: 8, right: 12, bottom: 4, left: 4 }}>
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#78716c' }} interval={Math.floor(equityChartData.length / 12)} />
                <YAxis tick={{ fontSize: 10, fill: '#78716c' }} domain={[45000, 56000]} tickFormatter={v => '$' + (v/1000).toFixed(0) + 'k'} />
                <Tooltip content={<EquityTooltip />} />
                <ReferenceLine y={50000} stroke="#a8a29e" strokeDasharray="2 4" />
                <ReferenceLine y={50100} stroke="#10b981" strokeDasharray="2 4" label={{ value: 'Locked floor $50,100', fill: '#059669', fontSize: 10, position: 'right' }} />
                <Line type="stepAfter" dataKey="balance" stroke="#1c1917" strokeWidth={1.5} dot={(props) => {
                  const d = props.payload;
                  if (d?.hardBlow) {
                    return <circle key={props.index} cx={props.cx} cy={props.cy} r={4} fill="#dc2626" stroke="#fff" strokeWidth={1} />;
                  }
                  if (d?.payout) {
                    return <rect key={props.index} x={props.cx-3} y={props.cy-3} width={6} height={6} fill="#10b981" stroke="#fff" strokeWidth={1} />;
                  }
                  return <g key={props.index} />;
                }} />
                <Line type="stepAfter" dataKey="floor" stroke="#fb7185" strokeWidth={1} strokeDasharray="3 3" dot={false} />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-3 text-xs text-stone-500 italic">
              Each red dot is a hard blow ($295 to repurchase). Green squares are payouts received. Account auto-resets after each blow to simulate continuous re-entry.
            </div>
          </div>
        </section>

        {/* Monthly P&L bars */}
        <section className="max-w-7xl mx-auto px-6 pb-6">
          <div className="bg-white border border-stone-200 rounded-lg p-5">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="font-display text-2xl">Monthly P&L</h2>
              <div className="text-xs text-stone-500 font-num">
                Avg/mo: <span className="text-stone-900">{fmtDollar(sim.totalPnl / sim.monthlyArr.length)}</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyChartData} margin={{ top: 4, right: 8, bottom: 4, left: 4 }}>
                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#78716c' }} interval={2} />
                <YAxis tick={{ fontSize: 10, fill: '#78716c' }} tickFormatter={v => '$' + (v/1000).toFixed(0) + 'k'} />
                <Tooltip
                  contentStyle={{ background: '#fff', border: '1px solid #e7e5e4', borderRadius: 6, fontSize: 12 }}
                  formatter={(v) => [fmtDollar(v), 'P&L']}
                />
                <ReferenceLine y={0} stroke="#a8a29e" />
                <Bar dataKey="pnl" radius={[2, 2, 0, 0]}>
                  {monthlyChartData.map((m, i) => (
                    <Cell key={i} fill={m.pnl >= 0 ? '#10b981' : '#fb7185'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Risk Level Comparison Table */}
        <section className="max-w-7xl mx-auto px-6 pb-6">
          <div className="bg-white border border-stone-200 rounded-lg p-5">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="font-display text-2xl">Risk-level comparison</h2>
              <div className="text-xs text-stone-500">click row to load</div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-num">
                <thead>
                  <tr className="text-left border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500 font-body">
                    <th className="py-2 pr-3">Multiplier</th>
                    <th className="py-2 pr-3">Risk/trade</th>
                    <th className="py-2 pr-3">Worst day</th>
                    <th className="py-2 pr-3">Soft locks</th>
                    <th className="py-2 pr-3">Hard blows</th>
                    <th className="py-2 pr-3">Total P&L</th>
                    <th className="py-2 pr-3">Payouts</th>
                    <th className="py-2 pr-3">Acct costs</th>
                    <th className="py-2 pr-3 text-right">Net cash</th>
                  </tr>
                </thead>
                <tbody>
                  {riskTable.map((r) => (
                    <tr
                      key={r.mult}
                      onClick={() => setMult(r.mult)}
                      className={"border-b border-stone-100 cursor-pointer hover:bg-stone-50 " + (Math.abs(mult - r.mult) < 0.001 ? "bg-amber-50" : "")}
                    >
                      <td className="py-2 pr-3 font-medium">{r.mult.toFixed(2)}x</td>
                      <td className="py-2 pr-3">${fmt(r.riskPerTrade)}</td>
                      <td className="py-2 pr-3 text-rose-600">{fmtDollar(r.worstDay.pnl)}</td>
                      <td className="py-2 pr-3">{r.softLocks}</td>
                      <td className="py-2 pr-3 text-rose-600">{r.hardBlows}</td>
                      <td className="py-2 pr-3 text-emerald-700">{fmtDollar(r.totalPnl)}</td>
                      <td className="py-2 pr-3">{r.nPayouts} <span className="text-stone-400 text-xs">/ {fmtDollar(r.totalPayoutCash)}</span></td>
                      <td className="py-2 pr-3 text-stone-500">−${fmt(r.totalAcctCost)}</td>
                      <td className="py-2 pr-3 text-right font-medium" style={{ color: r.netCash >= 0 ? '#047857' : '#be123c' }}>{fmtDollar(r.netCash)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Recent Year Highlight */}
        <section className="max-w-7xl mx-auto px-6 pb-6">
          <div className="bg-stone-900 text-stone-100 rounded-lg p-5 grain">
            <div className="text-xs uppercase tracking-[0.2em] text-amber-300 mb-2">Last 12 months only · May '25 → Apr '26</div>
            <h3 className="font-display text-2xl mb-3 text-white">The strategy improved markedly in the recent year</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-xs text-stone-400">Recent P&L</div>
                <div className="font-num text-2xl text-emerald-400">{fmtDollar(recentPnl)}</div>
              </div>
              <div>
                <div className="text-xs text-stone-400">Hard blows</div>
                <div className="font-num text-2xl">{recentBlows}</div>
              </div>
              <div>
                <div className="text-xs text-stone-400">Payouts</div>
                <div className="font-num text-2xl">{recentPayouts}</div>
              </div>
              <div>
                <div className="text-xs text-stone-400">Cash to you</div>
                <div className="font-num text-2xl text-amber-300">{fmtDollar(recentPayoutCash)}</div>
              </div>
            </div>
            <div className="mt-3 text-sm text-stone-300">
              At current settings (${fmt(sim.riskPerTrade)} risk), the most recent year shows the cleanest performance — useful baseline for forward expectations if regime persists.
            </div>
          </div>
        </section>

        {/* Recommendation */}
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-lg">
            <div className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-1">Recommendation</div>
            <h3 className="font-display text-3xl text-stone-900 mb-2">Set risk to <span className="font-num text-amber-700">${fmt(recommendation.riskPerTrade)}</span> per trade ({recommendation.mult.toFixed(2)}x)</h3>
            <p className="text-stone-700 leading-relaxed text-sm max-w-3xl">
              Highest expected net cash across the backtest: {fmtDollar(recommendation.netCash)} over 3 years from {recommendation.nPayouts} payouts, after replacing {recommendation.hardBlows} blown accounts. Risk above this point doesn't help — payout caps ($2k) flatten the upside while account costs and consistency-rule delays compound.
            </p>
          </div>
        </section>

        <footer className="border-t border-stone-200 py-6">
          <div className="max-w-7xl mx-auto px-6 text-xs text-stone-500">
            Simulation rules: $50k start · $2k trailing DD · $1,250 DLL · $52,100 lock threshold · 90/10 split · $1k min / $2k cap per payout · 20% consistency on first payout. Trades replayed chronologically; account auto-resets at $295 cost on hard blow. Adverse excursion used for intraday breach detection.
          </div>
        </footer>
      </div>
    </div>
  );
}

function KPI({ label, sub, value, accent = "stone" }) {
  const accentMap = {
    emerald: "text-emerald-700",
    rose: "text-rose-700",
    amber: "text-amber-700",
    stone: "text-stone-900",
  };
  return (
    <div className="bg-white border border-stone-200 rounded-lg p-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-stone-500">{label}</div>
      <div className={"font-num text-2xl mt-1 " + (accentMap[accent] || "text-stone-900")}>{value}</div>
      <div className="text-[11px] text-stone-500 mt-0.5">{sub}</div>
    </div>
  );
}

function EquityTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0]?.payload;
  if (!d) return null;
  return (
    <div className="bg-white border border-stone-200 rounded shadow-sm px-3 py-2 text-xs font-num">
      <div className="font-medium text-stone-900">{d.date}</div>
      <div className="text-stone-700">Balance: {d.balance ? fmtDollar(d.balance) : '—'}</div>
      <div className="text-rose-600">Floor: {fmtDollar(d.floor)}</div>
      <div className="text-stone-500">HWM: {fmtDollar(d.hwm)}</div>
      {d.hardBlow && <div className="text-rose-600 font-medium mt-1">⚠ Hard blow</div>}
      {d.payout && <div className="text-emerald-600 font-medium mt-1">✓ Payout</div>}
    </div>
  );
}
