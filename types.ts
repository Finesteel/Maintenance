
export enum Tab {
  DASHBOARD = 'Dashboard',
  LOGS = 'Maintenance Logs',
  STATUS = 'Status',
  LOGBOOK = 'Machine Logbook',
  JOBS = 'General Works',
  INVENTORY_LIST = 'Inventory View',
  PURCHASE_LOG = 'Purchase Log',
  STOCK_HISTORY = 'Stock History',
  KNOWLEDGE = 'Knowledge',
  SETTINGS = 'Settings'
}

export enum Shift {
  AM = 'AM',
  PM = 'PM'
}

export enum RepairResult {
  FIXED = 'Fixed (好用)',
  TEMPORARY = 'Temporary (勉强可用)',
  NOT_FIXED = 'Not Fixed (没有修好)',
  OBSERVATION = 'Observation (观察中)'
}

export enum RepairDifficulty {
  LEVEL_1 = 1,
  LEVEL_2 = 2,
  LEVEL_3 = 3,
  LEVEL_4 = 4,
  LEVEL_5 = 5
}

export enum MachineState {
  RUNNING = 'Running (正常运行)',
  RESTRICTED = 'Restricted (降速/带病运行)',
  DOWN = 'Down (停机)'
}

export enum MaintenanceType {
  MACHINE = 'Machine',
  FACILITY = 'Facility',
  ASSEMBLY = 'Assembly',
  REFURBISHMENT = 'Refurbishment',
  NON_PRODUCTION = 'Non-Production',
  PM_ROUTINE = 'PM-Routine' // Added for Preventive Maintenance
}

export enum JobStatus {
  PENDING = 'Pending',
  SCHEDULED = 'Scheduled',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface ConsumedPart {
  partId: string;
  partName: string;
  quantity: number;
  unitCost: number;
  stockType?: 'Original' | 'Copy' | 'Refurbished';
  photo?: string; // Specific photo of the part used
}

export interface Standard {
  text: string;
  keyAction?: string; // Granular quality control for this specific standard
  image?: string;
  consumedParts?: ConsumedPart[]; // Added for granular part tracking in KB
}

export interface ProcessStep {
  stepName: string;
  keyAction: string;
  standards: Standard[];
  consumedParts?: ConsumedPart[];
}

export interface RefurbishedDetails {
  repairedBy: string;
  repairDate: string;
  failureReason: string;
  usageNotes: string;
}

export interface PMLogEntry {
  id: string;
  machineName: string;
  category: 'WEEKLY' | 'MONTHLY' | '6MONTH' | 'YEARLY' | 'VALVE' | 'PM';
  weekNumber?: 1 | 2 | 3 | 4; // Distinct week for Monthly module
  item: string;
  figRef?: string;
  serviceDate: string;
  fitterName: string;
  checked: boolean;
  // Cycle tracking for Weekly module
  w1?: boolean;
  w2?: boolean;
  w3?: boolean;
  w4?: boolean;
  comments: string;
  photo?: string;
}

export interface BearingChangeEntry {
  id: string;
  machineName: string;
  assemblyId?: string; // Added to link to specific rollerRefs/Assembly Part
  rollerId: string;
  code: string;
  bearing: string;
  sealing?: string;
  circlip?: string;
  spacer?: string;
  name?: string;
  serviceChange: string; // e.g., "Bearing / Roller"
  date: string;
  fitter: string;
  note?: string;
  photo?: string;
}

export interface MaintenanceRecord {
  id: string;
  date: string;
  year: number;
  month: number;
  weekDay: string;
  shift: Shift;
  machineName: string;
  faultArea: string;
  faultReason: string;
  faultDescription: string;
  faultPhoto?: string; // Added for fault evidence
  repairAction: string | ProcessStep[];
  repairResult: RepairResult;
  machineStatusAfter: MachineState;
  difficulty: RepairDifficulty;
  
  startTime?: string;
  endTime?: string;
  totalDowntime: number;
  
  repairCost: number;
  serviceFee?: number; // Added for external service costs
  servicePoNumber?: string;
  serviceInvoicePhoto?: string; 
  serviceReportPhoto?: string; // New: Added for service report evidence
  repairTime: number; 
  technician: string;
  isProductionDelayed: boolean;
  isRecurring: boolean;
  isCompletedInSchedule?: boolean;
  remarks?: string;
  
  maintenanceType?: MaintenanceType;
  isExternal?: boolean;
  serviceVendor?: string;
  jobStatus?: JobStatus;
  completionPhoto?: string;

  sparePartId?: string;
  waitTime?: number;
  materialsUsed?: string;
  refurbishTargetPartId?: string;
  consumedParts?: ConsumedPart[];
}

export interface SparePart {
  id: string;
  partNumber: string;
  name: string;
  code: string;
  description?: string;
  photo?: string;
  additionalPhotos?: string[]; // New: Support for multiple photos
  purchaseUrl?: string; // New: Direct purchase link
  source: string;
  stockOriginal: number;
  stockCopy: number;
  stockRefurbished: number;
  minLevel: number;
  machineNames?: string[];
  location?: string;
  unitPrice: number; // Defaults to Original
  unitPriceCopy?: number; // Price for copy version
  isCustomMade?: boolean;
  copyCode?: string;
  customRequest?: string;
  copyQuantity?: number;
  copyTime?: string;
  currency?: string;
  size?: string;
  position?: string;
  vendor?: string;
  remarks?: string;
}

export interface ProcurementOrder {
  id: string;
  partId: string;
  partName: string;
  machineName?: string; // Added to attribute cost to specific machine
  orderStockType: 'Original' | 'Copy';
  orderDate: string;
  poNumber: string;
  vendor: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: 'Ordered' | 'Received' | 'Cancelled';
  receivedDate?: string;
  receivedPhoto?: string;
  requester?: string;
  deliveryMethod?: string;
  urgentPrice?: number;
  shippingFee?: number;
  estimatedArrival?: string;
}

export interface KnowledgeSparePart {
  partId: string;
  partName?: string;
  partImage?: string;
}

export interface InventoryTransaction {
  id: string;
  partId: string;
  partName: string;
  type: 'IN' | 'OUT';
  quantity: number;
  date: string;
  time?: string;
  photo?: string;
  reason: string;
  stockType: 'Original' | 'Copy' | 'Refurbished';
  admin?: string;
  receiver?: string;
  user?: string;
  refurbishedDetails?: RefurbishedDetails;
  maintenanceRecordId?: string; // Link to the specific maintenance log
}

export interface KnowledgeEntry {
  id: string;
  machineName: string;
  errorName: string;
  faultDescription?: string; // 新增：故障现象描述
  faultPhoto?: string; // Added for fault evidence in guide
  cause: string;
  troubleshootingLogic?: string; // 新增：故障排除思路
  preparation: string;
  processSteps: ProcessStep[];
  exceptionHandling: string;
  spareParts: KnowledgeSparePart[];
  tags: string[];
  author?: string;
  frequency: number;
  difficulty: RepairDifficulty; // Added for difficulty rating in guides
}
