document.addEventListener('DOMContentLoaded', () => {
document.querySelectorAll('input, select').forEach(input => {
input.addEventListener('input', updateRealtimeTotal);
input.addEventListener('change', updateRealtimeTotal);
});
document.getElementById('socket_circuits').addEventListener('input', (e) => renderCircuitInputs('socket', parseInt(e.target.value) || 0, document.getElementById('socket_circuits_container')));
document.getElementById('light_circuits').addEventListener('input', (e) => renderCircuitInputs('light', parseInt(e.target.value) || 0, document.getElementById('light_circuits_container')));
document.getElementById('ac_wiring_units').addEventListener('input', (e) => renderDedicatedCircuitInputs('ac_wiring', parseInt(e.target.value) || 0, document.getElementById('ac_wiring_circuits_container')));
document.getElementById('heater_wiring_units').addEventListener('input', (e) => renderDedicatedCircuitInputs('heater_wiring', parseInt(e.target.value) || 0, document.getElementById('heater_wiring_circuits_container')));
function renderCircuitInputs(prefix, count, container) {
container.innerHTML = '';
if (count <= 0) {
updateRealtimeTotal();
return;
}
let html = '';
for (let i = 1; i <= count; i++) {
html += `
<div class="circuit-container" data-circuit-id="${prefix}-${i}">
<p class="font-semibold text-gray-800">วงจรที่ ${i}</p>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mt-2">
<div>
<label for="${prefix}_circuit_${i}_panel_dist" class="text-sm text-slate-600">ระยะจากตู้ไฟ (ม.)</label>
<input type="number" id="${prefix}_circuit_${i}_panel_dist" class="dist-input form-input mt-1 block w-full sm:text-sm" placeholder="เมตร" min="0">
</div>
<div>
<label for="${prefix}_circuit_${i}_points" class="text-sm text-slate-600">จำนวนจุดในวงจรนี้</label>
<input type="number" id="${prefix}_circuit_${i}_points" data-point-control-for="${prefix}-${i}" class="point-count-input form-input mt-1 block w-full sm:text-sm" placeholder="จุด" min="1">
</div>
</div>
<div id="inter_point_container_${prefix}-${i}" class="mt-3"></div>
</div>
`;
}
container.innerHTML = html;
container.querySelectorAll('input').forEach(input => {
input.addEventListener('input', updateRealtimeTotal);
if(input.classList.contains('point-count-input')) {
input.addEventListener('input', handlePointCountChange);
}
});
updateRealtimeTotal();
}
function handlePointCountChange(e) {
const prefixId = e.target.dataset.pointControlFor;
const pointCount = parseInt(e.target.value) || 0;
const container = document.getElementById(`inter_point_container_${prefixId}`);
container.innerHTML = '';
if (pointCount > 1) {
let html = '<p class="text-sm text-slate-700 mt-2 font-medium">ระยะห่างระหว่างจุด (ม.)</p><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-1">';
for (let i = 1; i < pointCount; i++) {
html += `
<div class="flex flex-col">
<label for="${prefixId}_inter_dist_${i}" class="text-xs text-slate-500 mb-1">จุด ${i}  ${i+1}</label>
<input type="number" id="${prefixId}_inter_dist_${i}" class="dist-input form-input block w-full sm:text-sm" placeholder="เมตร" min="0">
</div>
`;
}
html += '</div>';
container.innerHTML = html;
container.querySelectorAll('input').forEach(input => {
input.addEventListener('input', updateRealtimeTotal);
});
}
updateRealtimeTotal();
}
function renderDedicatedCircuitInputs(prefix, count, container) {
container.innerHTML = '';
if (count <= 0) {
updateRealtimeTotal();
return;
}
let html = '';
const isAc = prefix === 'ac_wiring';
const unitSelectorLabel = isAc ? 'ขนาด BTU' : 'ขนาด Watt';
const unitOptions = isAc
? `<option value="12000">9,000 - 12,000 BTU</option>
<option value="18000">12,001 - 18,000 BTU</option>
<option value="24000">18,001 - 24,000 BTU</option>
<option value="30000">&gt; 24,000 BTU</option>`
: `<option value="3500">&lt; 3,500 W</option>
<option value="4500">3,501 - 4,500 W</option>
<option value="6000">4,501 - 6,000 W</option>
<option value="8000">&gt; 6,000 W</option>`;
for (let i = 1; i <= count; i++) {
html += `
<div class="circuit-container" data-circuit-id="${prefix}-${i}">
<p class="font-semibold text-gray-800">เครื่องที่ ${i}</p>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mt-2">
<div>
<label for="${prefix}_${i}_unit_size" class="text-sm text-slate-600">${unitSelectorLabel}</label>
<select id="${prefix}_${i}_unit_size" data-breaker-target="${prefix}_${i}_breaker" class="unit-size-selector form-input mt-1 block w-full sm:text-sm">
${unitOptions}
</select>
</div>
<div>
<label class="text-sm text-slate-600">เบรกเกอร์ที่แนะนำ</label>
<p id="${prefix}_${i}_breaker" class="mt-1 p-2 bg-slate-100 rounded-md text-slate-800 font-medium h-[38px] flex items-center"></p>
</div>
<div>
<label for="${prefix}_${i}_panel_to_breaker_dist" class="text-sm text-slate-600">ระยะ ตู้ไฟ  เบรกเกอร์ (ม.)</label>
<input type="number" id="${prefix}_${i}_panel_to_breaker_dist" class="dist-input form-input mt-1 block w-full sm:text-sm" placeholder="เมตร" min="0">
</div>
<div>
<label for="${prefix}_${i}_breaker_to_unit_dist" class="text-sm text-slate-600">ระยะ เบรกเกอร์  เครื่อง (ม.)</label>
<input type="number" id="${prefix}_${i}_breaker_to_unit_dist" class="dist-input form-input mt-1 block w-full sm:text-sm" placeholder="เมตร" min="0">
</div>
<div class="md:col-span-2">
<label for="${prefix}_${i}_panel_to_unit_dist_ground" class="text-sm text-slate-600">ระยะสายดิน ตู้ไฟ  เครื่อง (ม.)</label>
<input type="number" id="${prefix}_${i}_panel_to_unit_dist_ground" class="dist-input form-input mt-1 block w-full sm:text-sm" placeholder="เมตร" min="0">
</div>
<div class="md:col-span-2">
<label for="${prefix}_${i}_install_type" class="text-sm text-slate-600">รูปแบบติดตั้ง</label>
<select id="${prefix}_${i}_install_type" class="form-input mt-1 block w-full">
<option value="surface_pvc">เดินในท่อ PVC ลอย</option>
<option value="concealed_pvc">เดินในท่อ PVC ฝัง (รวมกรีด/ฉาบ)</option>
<option value="surface_emt">เดินในท่อ EMT ลอย</option>
</select>
</div>
</div>
</div>
`;
}
container.innerHTML = html;
container.querySelectorAll('input, select').forEach(input => {
input.addEventListener('input', updateRealtimeTotal);
});
container.querySelectorAll('.unit-size-selector').forEach(select => {
select.addEventListener('change', updateRecommendedBreaker);
updateRecommendedBreaker({ target: select });
});
updateRealtimeTotal();
}
function updateRecommendedBreaker(e) {
const selector = e.target;
const value = parseInt(selector.value);
const targetId = selector.dataset.breakerTarget;
const targetEl = document.getElementById(targetId);
const isAc = selector.id.startsWith('ac_wiring');
let breakerSize = 'N/A';
let breakerAmps = 0;
if (isAc) {
if (value <= 12000) { breakerSize = '20A'; breakerAmps = 20; }
else if (value <= 18000) { breakerSize = '20A'; breakerAmps = 20; }
else if (value <= 24000) { breakerSize = '32A'; breakerAmps = 32; }
else { breakerSize = '32A'; breakerAmps = 32; }
} else {
if (value <= 3500) { breakerSize = '20A'; breakerAmps = 20; }
else if (value <= 4500) { breakerSize = '20A'; breakerAmps = 20; }
else if (value <= 6000) { breakerSize = '32A'; breakerAmps = 32; }
else { breakerSize = '32A'; breakerAmps = 32; }
}
if (targetEl) {
targetEl.textContent = breakerSize;
targetEl.dataset.breakerAmps = breakerAmps;
}
}
function getMaterialQuantity(material, taskQuantity) {
const logic = material.usage_logic;
if (taskQuantity <= 0) return 0;
if (!logic) return taskQuantity;
let qty = 0;
if (logic.includes('per meter')) {
const factor = parseFloat(logic.split(' ')[0]);
qty = taskQuantity * factor;
} else if (logic.includes('per unit')) {
const factor = parseFloat(logic.split(' ')[0]);
qty = taskQuantity * factor;
} else if (logic.includes('ceil(m/2.92) pipes')) {
qty = Math.ceil(taskQuantity / 2.92);
} else if (logic.includes('ceil(m/3.05) pipes')) {
qty = Math.ceil(taskQuantity / 3.05);
} else if (logic.includes('ceil(m/2.92)-1 couplings')) {
qty = Math.max(0, Math.ceil(taskQuantity / 2.92) - 1);
} else if (logic.includes('ceil(m/3.05)-1 couplings')) {
qty = Math.max(0, Math.ceil(taskQuantity / 3.05) - 1);
} else {
qty = taskQuantity;
}
return Math.ceil(qty);
}
// ===================================================================
// V5.0 "MERGE POINT" (จุดผสาน)
// "แก้ไข" ฟังก์ชัน V4.1 `buildTaskQuantitiesFromConfig`
// ===================================================================
function buildTaskQuantitiesFromConfig() {
const quantities = new Map();
const addQty = (id, val) => quantities.set(id, (quantities.get(id) || 0) + val);
['socket', 'light'].forEach(prefix => {
const circuitCount = parseInt(document.getElementById(`${prefix}_circuits`).value) || 0;
if (circuitCount === 0) return;
const installType = document.getElementById(`${prefix}_type`).value;
// *** V5.0 MERGE (TRD 6.1) ***
// (ดึงค่า V5.0 fixtureType มา แต่จะใช้เฉพาะ prefix 'light' เท่านั้น)
const fixtureType = document.getElementById('v5_fixture_type').value;
for (let i = 1; i <= circuitCount; i++) {
const panelDist = parseFloat(document.getElementById(`${prefix}_circuit_${i}_panel_dist`)?.value) || 0;
const pointsInCircuit = parseInt(document.getElementById(`${prefix}_circuit_${i}_points`)?.value) || 0;
if(pointsInCircuit <= 0) continue;
let interDist = 0;
for (let j = 1; j < pointsInCircuit; j++) {
interDist += parseFloat(document.getElementById(`${prefix}-${i}_inter_dist_${j}`)?.value) || 0;
}
const totalWiringDist = panelDist + interDist;
const isSocket = prefix === 'socket';
// --- V5.0 LOGIC BRANCH (TRD 2.1) ---
if (installType === 'v5_pvc_trunking') {
const v5_task_id = V5_DATASTORE.pvc_trunking_tasks[prefix];
addQty(v5_task_id, totalWiringDist);
// (V5.0) ติดตั้งเต้ารับ/สวิตช์แบบลอย
const pointTaskId = isSocket ? '3.1' : '3.3';
addQty(pointTaskId, pointsInCircuit);
} 
// --- V4.1 ORIGINAL LOGIC ---
else if (installType === 'surface_vaf' && isSocket) {
addQty('1.3', totalWiringDist);
addQty('3.1', pointsInCircuit);
} else if (installType.includes('_pvc')) {
addQty(isSocket ? '1.1' : '1.2', totalWiringDist);
if (installType.includes('concealed')) {
addQty('2.3', totalWiringDist);
} else {
addQty('2.1', totalWiringDist);
}
const pointTaskId = isSocket ? (installType.includes('concealed') ? '3.2' : '3.1') : '3.3';
addQty(pointTaskId, pointsInCircuit);
} else if (installType.includes('_emt')) {
addQty(isSocket ? '1.1' : '1.2', totalWiringDist);
addQty('2.2', totalWiringDist);
const pointTaskId = isSocket ? '3.1' : '3.3';
addQty(pointTaskId, pointsInCircuit);
}
// --- END V4.1 LOGIC ---
if (!installType.includes('vaf') && installType !== 'v5_pvc_trunking') {
if (installType.includes('_pvc')) {
addQty('13.1', pointsInCircuit * 2);
} else if (installType.includes('_emt')) {
addQty('13.2', pointsInCircuit * 2);
}
}
// --- V5.0 LOGIC BRANCH (TRD 6.1) ---
if (!isSocket) {
// (V5.0) ถ้าเป็นงานแสงสว่าง ให้ใช้ task_id จาก fixtureType ที่เลือก
const v5_fixture_task_id = V5_DATASTORE.fixture_tasks[fixtureType];
addQty(v5_fixture_task_id, pointsInCircuit);
}
// --- END V5.0 LOGIC ---
}
});
const heaterUnits = parseInt(document.getElementById('heater_units').value) || 0;
if (heaterUnits > 0) {
addQty('7.1', heaterUnits);
const heaterDist = parseFloat(document.getElementById('heater_distance').value) || 0;
addQty('7.2', heaterDist * heaterUnits);
}
const acUnits = parseInt(document.getElementById('ac_units').value) || 0;
if(acUnits > 0) {
addQty('5.1', acUnits);
const acDist = parseFloat(document.getElementById('ac_distance').value) || 0;
addQty('5.2', acDist * acUnits);
}
addQty('5.3', parseInt(document.getElementById('pump_units').value) || 0);
addQty('5.4', parseInt(document.getElementById('fan_units').value) || 0);
const lanPoints = parseInt(document.getElementById('lan_points').value) || 0;
if (lanPoints > 0) {
addQty('11.1', lanPoints);
addQty('11.2', parseFloat(document.getElementById('lan_distance').value) || 0);
}
const tvPoints = parseInt(document.getElementById('tv_points').value) || 0;
if(tvPoints > 0) {
addQty('11.3', tvPoints);
addQty('11.4', parseFloat(document.getElementById('tv_distance').value) || 0);
}
addQty('11.5', parseInt(document.getElementById('cctv_points').value) || 0);
['ac_wiring', 'heater_wiring'].forEach(prefix => {
const unitCount = parseInt(document.getElementById(`${prefix}_units`)?.value) || 0;
if (unitCount === 0) return;
for (let i = 1; i <= unitCount; i++) {
const panelToBreakerDist = parseFloat(document.getElementById(`${prefix}_${i}_panel_to_breaker_dist`)?.value) || 0;
const breakerToUnitDist = parseFloat(document.getElementById(`${prefix}_${i}_breaker_to_unit_dist`)?.value) || 0;
const groundDist = parseFloat(document.getElementById(`${prefix}_${i}_panel_to_unit_dist_ground`)?.value) || 0;
const installType = document.getElementById(`${prefix}_${i}_install_type`)?.value;
const breakerEl = document.getElementById(`${prefix}_${i}_breaker`);
const breakerAmps = parseInt(breakerEl?.dataset.breakerAmps) || 0;
if (!installType || breakerAmps === 0) continue;
const totalConduitDist = panelToBreakerDist + breakerToUnitDist;
if (installType.includes('_pvc')) {
if (installType.includes('concealed')) {
addQty('2.3', totalConduitDist);
} else {
addQty('2.1', totalConduitDist);
}
addQty('13.1', 2);
} else if (installType.includes('_emt')) {
addQty('2.2', totalConduitDist);
addQty('13.2', 2);
}
addQty('1.4', totalConduitDist);
addQty('1.5', groundDist);
addQty('12.1', 1);
if (breakerAmps <= 16) addQty('10.1', 1);
else if (breakerAmps <= 20) addQty('10.2', 1);
else if (breakerAmps <= 32) addQty('10.3', 1);
}
});
const cuSize = document.getElementById('cu_replacement').value;
if (cuSize !== 'none') {
const taskId = { '4_slot': '9.1', '6_slot': '9.2', '8_slot': '9.3', '10_slot': '9.4', '12_slot': '9.5' }[cuSize];
addQty(taskId, 1);
}
if (document.getElementById('install_ground').checked){
addQty('6.1', 1);
}
addQty('10.1', parseInt(document.getElementById('mcb_16a').value) || 0);
addQty('10.2', parseInt(document.getElementById('mcb_20a').value) || 0);
addQty('10.3', parseInt(document.getElementById('mcb_32a').value) || 0);
if (document.getElementById('service_inspection').checked) addQty('8.1', 1);
if (document.getElementById('service_leak_find').checked) addQty('8.2', 1);
if (document.getElementById('service_trip_find').checked) addQty('8.3', 1);
addQty('8.4', parseInt(document.getElementById('service_lamp_replace').value) || 0);
// ===================================================================
// *** V5.0 MERGE (TRD 7.0) ***
// "เพิ่ม" ฟังก์ชันสำหรับดึงข้อมูล V5.0
// ===================================================================
addV5MainsQuantities(addQty);
addV5PumpQuantities(addQty);
addV5EVQuantities(addQty);
addV5DemolitionQuantities(addQty);
// *** END V5.0 MERGE ***
return quantities;
}
// ===================================================================
// *** V5.0 NEW FUNCTIONS ***
// (ฟังก์ชัน "ใหม่" ทั้งหมดที่ "เพิ่ม" เข้ามา)
// ===================================================================
function addV5MainsQuantities(addQty) {
// (TRD 1.0)
const rack1 = parseInt(document.getElementById('v5_rack1').value) || 0;
const rack2 = parseInt(document.getElementById('v5_rack2').value) || 0;
const rack3 = parseInt(document.getElementById('v5_rack3').value) || 0;
const rack4 = parseInt(document.getElementById('v5_rack4').value) || 0;
addQty(V5_DATASTORE.rack_tasks["1"], rack1);
addQty(V5_DATASTORE.rack_tasks["2"], rack2);
addQty(V5_DATASTORE.rack_tasks["3"], rack3);
addQty(V5_DATASTORE.rack_tasks["4"], rack4);
const poleHeight = document.getElementById('v5_pole_height').value;
const totalPoles = rack1 + rack2 + rack3 + rack4;
if (poleHeight !== 'none' && totalPoles > 0) {
const pole_task_id = V5_DATASTORE.pole_labor[poleHeight];
addQty(pole_task_id, totalPoles);
}
const cableType = document.getElementById('v5_main_cable_type').value;
const distance = parseInt(document.getElementById('v5_main_distance').value) || 0;
if (distance > 0) {
const cable_task_id = V5_DATASTORE.main_cable_tasks[cableType];
addQty(cable_task_id, distance);
}
}
function addV5PumpQuantities(addQty) {
// (TRD 3.0)
const units = parseInt(document.getElementById('v5_pump_units').value) || 0;
const distance = parseInt(document.getElementById('v5_pump_distance').value) || 0;
if (units <= 0 || distance <= 0) return;
const wiringType = document.getElementById('v5_pump_wiring_type').value;
const totalDistance = units * distance;
const pump_task_id = V5_DATASTORE.pump_wiring_tasks[wiringType];
addQty(pump_task_id, totalDistance);
if (wiringType === 'nyy_bury') {
addQty("V5-3.3", units); // เพิ่มกล่องกันน้ำ
}
if (wiringType === 'v4_conduit') {
// ถ้าเลือก V4.1 ต้องเพิ่มสายดินและท่อ
addQty('1.5', totalDistance); // สายดิน
addQty('2.1', totalDistance); // ท่อ PVC (สมมติฐาน)
addQty('13.1', units * 2); // คอนเนคเตอร์
}
}
function addV5EVQuantities(addQty) {
// (TRD 4.0)
const installType = document.getElementById('v5_ev_install_type').value;
const power = document.getElementById('v5_ev_power').value;
const distance = parseInt(document.getElementById('v5_ev_distance').value) || 0;
const tasks = V5_DATASTORE.ev_charger_tasks[power];
addQty(tasks.base, 1);
addQty(tasks.wiring, distance);
if (installType === 'new_tou') {
addQty(V5_DATASTORE.ev_misc_tasks.new_tou, 1);
}
}
function addV5DemolitionQuantities(addQty) {
// (TRD 5.0)
const lights = parseInt(document.getElementById('v5_demo_lights').value) || 0;
const sockets = parseInt(document.getElementById('v5_demo_sockets').value) || 0;
addQty(V5_DATASTORE.demolition_tasks.lights, lights);
addQty(V5_DATASTORE.demolition_tasks.sockets, sockets);
addQty(V5_DATASTORE.demolition_tasks.wiring, parseInt(document.getElementById('v5_demo_wiring').value) || 0);
addQty(V5_DATASTORE.demolition_tasks.ac, parseInt(document.getElementById('v5_demo_ac').value) || 0);
if (document.getElementById('v5_demo_patching').checked) {
const totalPoints = lights + sockets;
addQty(V5_DATASTORE.demolition_tasks.patching, totalPoints);
}
}
// ===================================================================
// V4.1 ORIGINAL FUNCTIONS (No Changes)
// ===================================================================
function calculateCosts() {
const taskQuantities = buildTaskQuantitiesFromConfig();
const results = { labor: [], material: [], combined: [], purchaseOrder: {} };
const qualityMultiplier = parseFloat(document.getElementById('material_quality').value) || 1.0;
const wastageFactor = (parseFloat(document.getElementById('wastage_factor').value) || 0) / 100;
const overheadFactor = (parseFloat(document.getElementById('overhead_factor').value) || 0) / 100;
const profitFactor = (parseFloat(document.getElementById('profit_factor').value) || 0) / 100;
let totalMaterialCost = 0;
let totalLaborCost = 0;
for (const [taskId, quantity] of taskQuantities.entries()) {
const task = allTasks.get(taskId);
if (!task || quantity <= 0) continue;
// Condition to hide connector tasks from BOQ reports
const isConnectorTask = taskId.startsWith('13.');
let taskTotalMaterial = 0;
task.material_components?.forEach(mat => {
if (mat.material_id === 'M-WH-HOSE-FLEX' && document.getElementById('heater_exclude_hoses').checked) {
return;
}
const matPrice = (priceList[mat.material_id] || 0) * qualityMultiplier;
const matQty = getMaterialQuantity(mat, quantity);
taskTotalMaterial += matPrice * matQty;
if (!results.purchaseOrder[mat.material_id]) {
results.purchaseOrder[mat.material_id] = {
description: allItems.get(mat.material_id)?.desc || mat.material_id,
spec: mat.spec, unit: "หน่วย", quantity: 0, unit_price: matPrice
};
}
results.purchaseOrder[mat.material_id].quantity += matQty;
});
let taskTotalLabor = 0;
task.labor_components?.forEach(lab => {
taskTotalLabor += (priceList[lab.labor_id] || 0) * quantity;
});
const groundDist = parseFloat(document.getElementById('ground_distance').value) || 0;
if (taskId === '6.1' && groundDist > 0) {
const wireId = "M-WIRE-GND-10SQMM";
const wirePrice = (priceList[wireId] || 0) * qualityMultiplier;
const wireCost = wirePrice * groundDist;
taskTotalMaterial += wireCost;
if(results.purchaseOrder[wireId]) {
results.purchaseOrder[wireId].quantity += groundDist;
} else {
results.purchaseOrder[wireId] = {
description: "สายดิน THW 10mm?",
spec: "สายดิน THW 10mm? สีเขียว", unit: "เมตร", quantity: groundDist, unit_price: wirePrice
};
}
}
totalMaterialCost += taskTotalMaterial;
totalLaborCost += taskTotalLabor;
// Only add item to BOQ report arrays if it's not a connector task
if (!isConnectorTask) {
const combinedItem = {
id: task.task_id, description: task.task_name, quantity: quantity,
unit: task.unit_of_measure, material_unit_cost: 0, labor_unit_cost: 0,
};
combinedItem.material_unit_cost = (taskTotalMaterial / quantity) || 0;
combinedItem.labor_unit_cost = (taskTotalLabor / quantity) || 0;
results.labor.push({ ...combinedItem, unit_price: combinedItem.labor_unit_cost, total_price: taskTotalLabor });
results.material.push({ ...combinedItem, unit_price: combinedItem.material_unit_cost, total_price: taskTotalMaterial });
results.combined.push(combinedItem);
}
}
const selectedProvince = document.getElementById('province_selector').value;
const provinceMult = appData.provinceMultipliers[selectedProvince] || appData.provinceMultipliers.default;
totalLaborCost *= provinceMult.labor;
totalMaterialCost *= provinceMult.material;
const

