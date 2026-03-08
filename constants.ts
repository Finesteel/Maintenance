
import { MaintenanceRecord, RepairResult, Shift, SparePart, KnowledgeEntry, MachineState, ProcurementOrder, InventoryTransaction, MaintenanceType, JobStatus, RepairDifficulty } from './types';

export const MACHINES = [
  // Production Equipment
  'FT1', 'FT2', 'MST', 'PL22', 'ROBO', 'SL28', 'SL300', 'SL32', 'Threading',
  // Forklifts
  'Toyota Forklift', 'Nissan Forklift', 'Hyster Forklift', 'JCB',
  // Overhead Cranes
  'G1', 'G2', 'G3', 'G4', 'G5', 
  'C11', 'C12', 'C13', 'C14', 'C15', 'C16', // Bay 1
  'C21', 'C22', 'C23', 'C24', 'C25', 'C26'  // Bay 2
];

// --- NEW SERVICE VENDORS ---
export const VENDORS = ['Lightstream (Elec)', 'Schnell (Service)', 'MEP (Service)', 'Local Plumber', 'Local Welder', 'Kone Cranes'];

// --- NEW HIERARCHICAL FAULT STRUCTURE ---
export const FAULT_CATEGORY_MAP: Record<string, string[]> = {
  'Hydraulic System (液压)': [
    'Hydraulic Oil', 'Hydraulic Filter', 'Hydraulic Hose', 'Hydraulic Pump', 'Valve Block', 'Cylinder', 'O-Ring/Seal'
  ],
  'Computer System (电脑)': [
    'Computer System', 'PLC', 'Sensor', 'Proxy', 'Encoder', 'HMI Screen', 'Cable/Wire'
  ],
  'Roller System (调直轮)': [
    'Straightening Roller', 'Support Roller', 'Infeed Roller 1', 'Infeed Roller 2', 'Bearing', 'Shaft', 'Gearbox', 'Chain/Belt'
  ],
  'Shear System (剪切)': [
    'Shear Blade', 'Shear Unit', 'Shear Support', 'Cylinder (Shear)'
  ],
  'Bender System (弯曲)': [
    'Turret', 'Bender Head', 'Central Pin', 'Lateral Pin', 'Bender Bushing', 'Mandrel'
  ],
  'Unloading Cart (接料车)': [
    'Unloading Cart A', 'Unloading Cart B', 'Energy Chain (Cart)', 'Cart Rail', 'Cart Board', 'Pneumatic Cylinder'
  ],
  'Wire Loading (进料)': [
    'Payoff Station', 'Winch', 'Bundle Trolly', 'Magnet', 'Pulling Gripper', 'Brake System'
  ],
  'Forklift Specific (叉车专用)': [
    'Engine/Motor', 'Battery/Fuel System', 'Mast/Forks', 'Steering System', 'Tires/Wheels', 'Seat/Safety Belt'
  ],
  'Crane Specific (行车专用)': [
    'Hoisting Motor', 'Wire Rope/Chain', 'Control Pendant/Remote', 'End Carriage/Wheels', 'Bridge Rails', 'Hook Block'
  ],
  'General / Other (通用)': [
    'Electrical', 'Pneumatic', 'General Wear Part', 'Safety Guard', 'Light Curtain'
  ]
};

// Flatten the map to keep backward compatibility with existing Dropdowns that expect a simple string array
export const FAULT_AREAS = Object.values(FAULT_CATEGORY_MAP).flat().sort();


export const TECHNICIANS = ['Baohe Tian', 'Chris', 'John', 'Kurtic Pink', 'Weidong Tang', 'Yuan Kai'];

export const MOCK_RECORDS: MaintenanceRecord[] = [
  // --- AUGUST 2025 ---
  {
    id: 'R-Aug-01',
    date: '2025-08-05',
    year: 2025, month: 8, weekDay: 'Tuesday', shift: Shift.AM,
    machineName: 'SL300',
    faultArea: 'Shear Blade',
    faultReason: 'Blade Dull',
    faultDescription: 'Cutting edge worn out, creating burrs.',
    repairAction: 'Replaced with new blade.',
    repairResult: RepairResult.FIXED,
    machineStatusAfter: MachineState.RUNNING,
    difficulty: 2,
    sparePartId: '4C0744', // Blade
    repairCost: 150, // Matches Part Price
    repairTime: 1.5, waitTime: 0, totalDowntime: 1.5,
    technician: 'John',
    isProductionDelayed: false, isCompletedInSchedule: true, isRecurring: false,
    maintenanceType: MaintenanceType.MACHINE,
    isExternal: false
  },
  {
    id: 'R-Aug-02',
    date: '2025-08-08',
    year: 2025, month: 8, weekDay: 'Friday', shift: Shift.PM,
    machineName: 'FT1',
    faultArea: 'Central Pin',
    faultReason: 'Pin Deformed',
    faultDescription: 'Central pin bent during heavy gauge operation.',
    repairAction: 'Replaced Central Pin.',
    repairResult: RepairResult.FIXED,
    machineStatusAfter: MachineState.RUNNING,
    difficulty: 3,
    sparePartId: '6C1412', // Pin
    repairCost: 280, 
    repairTime: 2.0, waitTime: 0.5, totalDowntime: 2.5,
    technician: 'Baohe Tian',
    isProductionDelayed: true, isCompletedInSchedule: true, isRecurring: false,
    maintenanceType: MaintenanceType.MACHINE,
    isExternal: false
  },
  // ... (Other records assumed implicit MACHINE type)
  {
    id: 'J-Oct-01',
    date: '2025-10-15',
    year: 2025, month: 10, weekDay: 'Wednesday', shift: Shift.AM,
    machineName: 'Main Factory Lights',
    faultArea: 'Electrical',
    faultReason: 'Bulbs blown',
    faultDescription: 'High bay lights flickering in Area A',
    repairAction: 'Replaced ballasts and bulbs',
    repairResult: RepairResult.FIXED,
    machineStatusAfter: MachineState.RUNNING,
    difficulty: 2,
    repairCost: 1200,
    repairTime: 4,
    waitTime: 24,
    totalDowntime: 0,
    technician: 'External',
    isProductionDelayed: false, isCompletedInSchedule: true, isRecurring: false,
    maintenanceType: MaintenanceType.FACILITY,
    isExternal: true,
    jobStatus: JobStatus.COMPLETED,
    serviceVendor: 'Lightstream (Elec)',
    servicePoNumber: 'SPO-2025-001'
  }
];

export const MOCK_INVENTORY: SparePart[] = [
  // ... (Existing MOCK_INVENTORY data)
  { 
    id: '4C0744', 
    partNumber: '4C0744',
    name: 'Blade', 
    code: '4C0744', 
    source: 'MEP',
    description: 'Shear Unit Blade',
    machineNames: ['SL300', 'SL28'], // Updated to Array
    location: 'Shear Unit',
    stockOriginal: 1,
    stockCopy: 5,
    stockRefurbished: 1,
    minLevel: 5,
    isCustomMade: true,
    copyCode: 'B-CN-001',
    customRequest: 'Domestic Steel',
    copyQuantity: 10,
    copyTime: '7 days',
    unitPrice: 150,
    currency: 'USD',
    size: 'Standard',
    position: 'Shear Unit'
  },
  { 
    id: '6C1412', 
    partNumber: '',
    name: 'CENTRAL PIN Ø40 S=12', 
    code: '6C1412', 
    source: 'MEP',
    machineNames: ['FT1'], // Updated to Array
    location: 'Central Pin',
    stockOriginal: 2,
    stockCopy: 0,
    stockRefurbished: 0,
    minLevel: 2,
    isCustomMade: false,
    unitPrice: 280,
    currency: 'EUR'
  },
  { 
    id: '3C0421', 
    partNumber: 'GF91',
    name: 'Spacer - GF91', 
    code: '3C0421', 
    source: 'Generic',
    machineNames: ['FT1', 'FT2', 'SL300', 'SL28'], // Updated to Array (Shared part)
    location: 'General Wear Part',
    size: 'OD 24 ID17 Thickness 7',
    stockOriginal: 12,
    stockCopy: 51,
    stockRefurbished: 10,
    minLevel: 10,
    isCustomMade: true,
    copyCode: 'AC240715',
    copyQuantity: 50,
    unitPrice: 13.95,
    currency: 'USD'
  },
  { 
    id: '4C2217M', 
    partNumber: '',
    name: 'CENTRAL PIN', 
    code: '4C2217M', 
    source: 'MEP',
    machineNames: ['PL22'], 
    location: 'Central Pin',
    size: 'D.48 S.12 (MOD Plus)',
    stockOriginal: 0,
    stockCopy: 8,
    stockRefurbished: 0,
    minLevel: 5,
    isCustomMade: true,
    copyCode: 'AC240715',
    remarks: 'Replaces 4C1816',
    unitPrice: 166.70,
    currency: 'USD'
  },
  { 
    id: '5437107085', 
    partNumber: 'MLD500-XT2L',
    name: 'Safety Barrier Set', 
    code: '5437107085', 
    source: 'Leuze',
    description: 'Transmitter MLD500-XT2L / Receiver MLD520-XR2L',
    machineNames: ['SL300', 'ROBO'], 
    location: 'Light Curtain',
    stockOriginal: 1,
    stockCopy: 0,
    stockRefurbished: 0,
    minLevel: 1,
    isCustomMade: false,
    vendor: 'Elvin',
    unitPrice: 850,
    currency: 'USD'
  },
  {
    id: 'BR-6204',
    partNumber: '6204-2RS',
    name: 'Deep Groove Ball Bearing',
    code: 'BR-001',
    source: 'SKF',
    description: 'Sealed bearing for rollers',
    machineNames: ['FT1', 'FT2', 'SL300', 'SL28', 'PL22'], 
    location: 'Bearing',
    stockOriginal: 10,
    stockCopy: 20,
    stockRefurbished: 0,
    minLevel: 15,
    isCustomMade: false,
    vendor: 'Local Bearing Shop',
    unitPrice: 8.50,
    currency: 'USD'
  },
  // New Parts from image context
  { id: '4C1842', code: '4C1842', name: 'Blade', machineNames: ['SL300'], location: 'Shear Blade', stockOriginal: 2, stockCopy: 10, stockRefurbished: 0, minLevel: 3, unitPrice: 120, isCustomMade: true, partNumber: '4C1842', source: 'Schnell' },
  { id: '6C1413', code: '6C1413', name: 'CENTRAL PIN Ø48 S=15', machineNames: ['FT2'], location: 'Central Pin', stockOriginal: 1, stockCopy: 5, stockRefurbished: 0, minLevel: 2, unitPrice: 250, isCustomMade: false, partNumber: '', source: 'MEP' },
  { id: '6C1664', code: '6C1664', name: 'CENTRAL PIN Ø60 S=15', machineNames: ['FT2'], location: 'Central Pin', stockOriginal: 0, stockCopy: 2, stockRefurbished: 0, minLevel: 1, unitPrice: 300, isCustomMade: false, partNumber: '', source: 'MEP' },
  { id: '4C1951', code: '4C1951', name: 'Measuring Roller', machineNames: ['SL28'], location: 'Infeed Roller 1', stockOriginal: 26, stockCopy: 0, stockRefurbished: 0, minLevel: 5, unitPrice: 80, isCustomMade: true, partNumber: '4C1951', source: 'MEP' },
  { id: '4C2402', code: '4C2402', name: 'Roller', machineNames: ['SL28'], location: 'Straightening Roller', stockOriginal: 18, stockCopy: 0, stockRefurbished: 0, minLevel: 10, unitPrice: 45, isCustomMade: true, partNumber: '4C2402', source: 'MEP' }
];

export const MOCK_PROCUREMENT_ORDERS: ProcurementOrder[] = [
  // ... (Existing MOCK_PROCUREMENT_ORDERS data)
  { id: 'PO-001', partId: '4C0744', partName: 'Blade', orderDate: '2025-08-20', poNumber: 'PO-2025-801', vendor: 'MEP Italy', quantity: 5, unitPrice: 150, totalPrice: 750, status: 'Received', receivedDate: '2025-09-01', requester: 'Elvin', deliveryMethod: 'Air Freight', orderStockType: 'Original' },
  { id: 'PO-002', partId: '3C0421', partName: 'Spacer - GF91', orderDate: '2025-08-25', poNumber: 'PO-2025-805', vendor: 'Local Shop', quantity: 50, unitPrice: 13.95, totalPrice: 697.5, status: 'Received', receivedDate: '2025-09-05', requester: 'James', deliveryMethod: 'Standard', orderStockType: 'Copy' },
  { id: 'PO-003', partId: '6C1412', partName: 'CENTRAL PIN Ø40', orderDate: '2025-09-01', poNumber: 'PO-2025-901', vendor: 'MEP Italy', quantity: 2, unitPrice: 280, totalPrice: 560, status: 'Ordered', requester: 'Leslie', deliveryMethod: 'Express', urgentPrice: 50, estimatedArrival: '2025-09-20', orderStockType: 'Original' },
  { id: 'PO-004', partId: '4C1951', partName: 'Measuring Roller', orderDate: '2025-09-02', poNumber: 'PO-2025-902', vendor: 'Schnell', quantity: 26, unitPrice: 80, totalPrice: 2080, status: 'Received', receivedDate: '2025-09-10', requester: 'Winston', deliveryMethod: 'Sea Freight', orderStockType: 'Original' },
  { id: 'PO-005', partId: '4C1753K', partName: 'Roller', orderDate: '2025-09-05', poNumber: 'PO-2025-905', vendor: 'Generic', quantity: 18, unitPrice: 45, totalPrice: 810, status: 'Ordered', requester: 'Elvin', deliveryMethod: 'Standard', estimatedArrival: '2025-09-25', orderStockType: 'Original' },
  { id: 'PO-006', partId: '2C3863', partName: 'Bending Pin', orderDate: '2025-09-08', poNumber: 'PO-2025-908', vendor: 'Domestic Supplier', quantity: 14, unitPrice: 22, totalPrice: 308, status: 'Ordered', requester: 'Old Tian', deliveryMethod: 'Standard', orderStockType: 'Copy' },
  { id: 'PO-007', partId: '4C1795', partName: '6C2152 Lateral Pin', orderDate: '2025-09-10', poNumber: 'PO-2025-912', vendor: 'MEP', quantity: 16, unitPrice: 95, totalPrice: 1520, status: 'Received', receivedDate: '2025-09-15', requester: 'Simon', orderStockType: 'Original' },
  { id: 'PO-008', partId: '3C1572', partName: 'Cap / Cover', orderDate: '2025-09-12', poNumber: 'PO-2025-915', vendor: 'Local Shop', quantity: 12, unitPrice: 5, totalPrice: 60, status: 'Ordered', requester: 'Lincoln', deliveryMethod: 'Standard', orderStockType: 'Copy' },
  { id: 'PO-009', partId: 'BR-6204', partName: 'Bearing 6204', orderDate: '2025-09-14', poNumber: 'PO-2025-920', vendor: 'SKF', quantity: 100, unitPrice: 8.5, totalPrice: 850, status: 'Ordered', requester: 'Elvin', deliveryMethod: 'Express', orderStockType: 'Original' },
  { id: 'PO-010', partId: '4C0744', partName: 'Blade', orderDate: '2025-09-15', poNumber: 'PO-2025-922', vendor: 'Custom CN', quantity: 10, unitPrice: 60, totalPrice: 600, status: 'Ordered', requester: 'James', deliveryMethod: 'Ground', orderStockType: 'Copy' }
];

export const MOCK_TRANSACTIONS: InventoryTransaction[] = [
  // ... (Existing MOCK_TRANSACTIONS data)
  { id: 'TX-001', partId: '3C0421', partName: 'Spacer - GF91', type: 'OUT', quantity: 15, date: '2025-09-02', time: '09:30', reason: 'Regular maintenance', stockType: 'Copy', admin: 'Manager', receiver: 'Elvin' },
  { id: 'TX-002', partId: '3C0421', partName: 'Spacer - GF91', type: 'OUT', quantity: 10, date: '2025-09-10', time: '14:15', reason: 'Replacement', stockType: 'Copy', admin: 'Manager', receiver: 'James' },
  { id: 'TX-003', partId: '4C0744', partName: 'Blade', type: 'OUT', quantity: 4, date: '2025-09-05', time: '10:00', reason: 'Dull blade', stockType: 'Original', admin: 'Manager', receiver: 'Lincoln' },
  { id: 'TX-004', partId: '4C0744', partName: 'Blade', type: 'OUT', quantity: 2, date: '2025-09-12', time: '16:45', reason: 'Broken', stockType: 'Copy', admin: 'Manager', receiver: 'Old Tian' },
  { id: 'TX-005', partId: '4C2402', partName: 'Roller', type: 'OUT', quantity: 8, date: '2025-09-08', time: '08:15', reason: 'Wear and tear', stockType: 'Original', admin: 'Manager', receiver: 'Simon' },
  { id: 'TX-006', partId: '4C1951', partName: 'Measuring Roller', type: 'OUT', quantity: 6, date: '2025-09-09', time: '11:20', reason: 'Sensor drift', stockType: 'Original', admin: 'Manager', receiver: 'Winston' },
  { id: 'TX-007', partId: 'BR-6204', partName: 'Deep Groove Ball Bearing', type: 'OUT', quantity: 12, date: '2025-09-11', time: '13:00', reason: 'Roller rebuild', stockType: 'Original', admin: 'Manager', receiver: 'Leslie' },
  { id: 'TX-008', partId: 'BR-6204', partName: 'Deep Groove Ball Bearing', type: 'OUT', quantity: 8, date: '2025-09-15', time: '09:45', reason: 'Conveyor fix', stockType: 'Copy', admin: 'Manager', receiver: 'Elvin' },
  { id: 'TX-009', partId: '4C2217M', partName: 'CENTRAL PIN', type: 'OUT', quantity: 3, date: '2025-09-14', time: '15:30', reason: 'Bent pin', stockType: 'Copy', admin: 'Manager', receiver: 'James' },
  { id: 'TX-010', partId: '6C1412', partName: 'CENTRAL PIN Ø40 S=12', type: 'OUT', quantity: 1, date: '2025-09-15', time: '10:10', reason: 'Broken', stockType: 'Original', admin: 'Manager', receiver: 'Lincoln' },
  
  // Stock IN
  { id: 'TX-011', partId: '4C0744', partName: 'Blade', type: 'IN', quantity: 5, date: '2025-09-01', time: '08:00', reason: 'PO-2025-801 Received', stockType: 'Original', admin: 'System' },
  { id: 'TX-012', partId: '3C0421', partName: 'Spacer - GF91', type: 'IN', quantity: 50, date: '2025-09-05', time: '14:00', reason: 'PO-2025-805 Received', stockType: 'Copy', admin: 'System' },
  { id: 'TX-013', partId: '4C1951', partName: 'Measuring Roller', type: 'IN', quantity: 26, date: '2025-09-10', time: '09:30', reason: 'PO-2025-902 Received', stockType: 'Original', admin: 'System' },
  { id: 'TX-014', partId: '4C1795', partName: '6C2152 Lateral Pin', type: 'IN', quantity: 16, date: '2025-09-15', time: '11:00', reason: 'PO-2025-912 Received', stockType: 'Original', admin: 'System' },
  
  // Refurbished IN
  { id: 'TX-015', partId: '4C0744', partName: 'Blade', type: 'IN', quantity: 1, date: '2025-09-06', time: '16:00', reason: 'Sharpened', stockType: 'Refurbished', admin: 'Manager', refurbishedDetails: { repairedBy: 'Local Shop', repairDate: '2025-09-05', failureReason: 'Dull', usageNotes: 'Use for rough cutting' } },
  { id: 'TX-016', partId: '3C0421', partName: 'Spacer - GF91', type: 'IN', quantity: 10, date: '2025-09-07', time: '10:45', reason: 'Cleaned', stockType: 'Refurbished', admin: 'Manager', refurbishedDetails: { repairedBy: 'Elvin', repairDate: '2025-09-07', failureReason: 'Dirty', usageNotes: 'Good condition' } },
  
  // More OUT
  { id: 'TX-017', partId: '6C1429', partName: 'CENTRAL PIN Ø80 S=20', type: 'OUT', quantity: 1, date: '2025-09-16', time: '08:20', reason: 'Replacement', stockType: 'Original', admin: 'Manager', receiver: 'Simon' },
  { id: 'TX-018', partId: '4C1842', partName: 'Blade', type: 'OUT', quantity: 2, date: '2025-09-17', time: '13:40', reason: 'Broken', stockType: 'Copy', admin: 'Manager', receiver: 'James' },
  { id: 'TX-019', partId: '4C1841', partName: 'Blade Ø6', type: 'OUT', quantity: 3, date: '2025-09-18', time: '09:15', reason: 'Wear', stockType: 'Original', admin: 'Manager', receiver: 'Old Tian' },
  { id: 'TX-020', partId: '5437107085', partName: 'Safety Barrier Set', type: 'OUT', quantity: 1, date: '2025-09-19', time: '15:50', reason: 'Damaged by forklift', stockType: 'Original', admin: 'Manager', receiver: 'Elvin' }
];

export const MOCK_KNOWLEDGE: KnowledgeEntry[] = [
  // ... (Existing MOCK_KNOWLEDGE data)
  { 
    id: 'K001', 
    machineName: 'SL32', 
    errorName: 'Error 404: Low Hydraulic Pressure', 
    cause: 'Clogged filter or leaked O-ring in valve block', 
    preparation: 'Lockout Tagout (LOTO), Prepared Oil Pan, Rag, Wrench Set 10-24mm',
    processSteps: [
      {
        stepName: 'Shutdown & Access',
        keyAction: 'Ensure zero pressure',
        standards: [
          { text: '1. Shut down pump motor.', image: '' },
          { text: '2. Wait for gauge to read 0.', image: '' },
          { text: '3. Locate main filter housing.', image: '' }
        ]
      },
      {
        stepName: 'Filter Inspection',
        keyAction: 'Check for debris',
        standards: [
          { text: '1. Unscrew cap (25Nm torque).', image: '' },
          { text: '2. Inspect filter element for metal shavings.', image: '' },
          { text: '3. Replace if clogged.', image: '' }
        ]
      },
      {
        stepName: 'Reassembly',
        keyAction: 'Seal Check',
        standards: [
          { text: '1. Lubricate new O-ring.', image: '' },
          { text: '2. Install filter.', image: '' },
          { text: '3. Tighten cap.', image: '' }
        ]
      }
    ],
    exceptionHandling: 'If housing is cracked, order replacement part immediately and tag machine as DOWN.',
    spareParts: [
        { partId: 'S-101', partName: 'Hydraulic Filter', partImage: '' },
        { partId: 'S-103', partName: 'O-Ring Set', partImage: '' }
    ],
    tags: ['Hydraulic', 'Pressure', 'Leak'], 
    frequency: 5,
    difficulty: RepairDifficulty.LEVEL_3
  },
  { 
    id: 'K002', 
    machineName: 'ROBO', 
    errorName: 'E-500 Axis Deviation', 
    cause: 'Calibration drift due to impact or wear', 
    preparation: 'Calibration jig, Teaching Pendant, Leveling tool',
    processSteps: [
      {
        stepName: 'Homing',
        keyAction: 'Clear Workspace',
        standards: [
            { text: '1. Move robot to home position using pendant.', image: '' },
            { text: '2. Ensure no obstacles in path.', image: '' }
        ]
      },
      {
        stepName: 'Jig Setup',
        keyAction: 'Precision Mount',
        standards: [
            { text: '1. Mount calibration jig to base.', image: '' },
            { text: '2. Secure with M6 bolts.', image: '' }
        ]
      },
      {
        stepName: 'Routine Execution',
        keyAction: 'Auto-Correction',
        standards: [
            { text: '1. Run Calib_Routine_01.', image: '' },
            { text: '2. Verify points are within 0.05mm tolerance.', image: '' }
        ]
      }
    ],
    exceptionHandling: 'If deviation persists > 1mm, check servo motor coupling tightness.',
    spareParts: [
        { partId: 'S-201', partName: 'Servo Motor', partImage: '' }
    ],
    tags: ['Software', 'Calibration', 'Robot'], 
    frequency: 2,
    difficulty: RepairDifficulty.LEVEL_4
  },
  { 
    id: 'K003', 
    machineName: 'PL22', 
    errorName: 'Feeder Jam Alarm', 
    cause: 'Material tolerance out of spec or dirty rollers', 
    preparation: 'Alcohol wipes, Air gun, Safety gloves',
    processSteps: [
      {
        stepName: 'Isolate Jam',
        keyAction: 'Release Tension',
        standards: [
            { text: '1. Open side cover.', image: '' },
            { text: '2. Release tension lever to free material.', image: '' }
        ]
      },
      {
        stepName: 'Clear Material',
        keyAction: 'Remove Debris',
        standards: [
            { text: '1. Pull out jammed material.', image: '' },
            { text: '2. Use air gun to clean sensor eye.', image: '' }
        ]
      },
      {
        stepName: 'Reset',
        keyAction: 'Tension Set',
        standards: [
            { text: '1. Reload material.', image: '' },
            { text: '2. Set tension to 4.5 on dial.', image: '' },
            { text: '3. Reset alarm.', image: '' }
        ]
      }
    ],
    exceptionHandling: 'If jamming repeats every 5 mins, check raw material width consistency.',
    spareParts: [],
    tags: ['Mechanical', 'Jam', 'Feeder'], 
    frequency: 12,
    difficulty: RepairDifficulty.LEVEL_2
  },
];
