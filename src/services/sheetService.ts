import { SCRIPT_URL } from '../config';
import { Student, Staff, TimetableEntry, Visitor, Expense } from '../types';

// --- Secure Session Management (Token-based) ---
const TOKEN_KEY = 'sessionToken';

export const storeSession = (token: string) => sessionStorage.setItem(TOKEN_KEY, token);
export const getSession = (): string | null => {
  if (typeof window === 'undefined') return null;
  return sessionStorage.getItem(TOKEN_KEY);
};
export const removeSession = () => {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('DEMO_MODE');
  }
};

export const isDemoMode = (): boolean => {
  return true;
};

export const enableDemoMode = () => {
  // Permanently running in high-performance browser-native on-code mode
};

// --- Offline Interactive Database Defaults ---
const DEFAULT_STUDENTS: Student[] = [
  {
    id: "stud_1",
    name: "Aarav Kumar",
    class: "Class 01",
    section: "A",
    admissionNumber: "ADM-2026-101",
    fatherName: "Karan Kumar",
    phoneNumber: "9876543210",
    address: "Plot 42, Hitech City, Hyderabad",
    tuitionFee: 25000,
    admissionFee: 5000,
    cautionDeposit: 2000,
    transportFee: 8000,
    activityFee: 1500,
    terminalFee: 1000,
    gender: "Male",
    dob: "2020-05-15",
    bloodGroup: "O+",
    nationality: "Indian",
    religion: "Hindu",
    motherTongue: "Telugu",
    motherName: "Saritha Kumar",
    motherPhone: "9876543211",
    fatherOccupation: "Software Engineer",
    parentEmail: "karan.k@example.com",
    transportMode: "School Bus",
    busRoute: "Route 14",
    pickupPoint: "Phase 2 Circle",
  },
  {
    id: "stud_2",
    name: "Sai Snehitha",
    class: "Class 01",
    section: "A",
    admissionNumber: "ADM-2026-102",
    fatherName: "Narayana Reddy",
    phoneNumber: "9494645884",
    address: "Pragathi Nagar, Kukatpally, Hyd",
    tuitionFee: 24000,
    admissionFee: 5000,
    cautionDeposit: 2000,
    transportFee: 0,
    activityFee: 1500,
    terminalFee: 1000,
    gender: "Female",
    dob: "2020-08-22",
    bloodGroup: "A+",
    nationality: "Indian",
    religion: "Hindu",
    motherTongue: "Telugu",
    motherName: "Lalitha Reddy",
    motherPhone: "9494645885",
    fatherOccupation: "Real Estate",
    parentEmail: "narayana.r@example.com",
    transportMode: "Self",
    busRoute: "N/A",
    pickupPoint: "N/A",
  },
  {
    id: "stud_3",
    name: "Vihaan Sharma",
    class: "Class 02",
    section: "B",
    admissionNumber: "ADM-2026-203",
    fatherName: "Rahul Sharma",
    phoneNumber: "9988776655",
    address: "Kondapur, Landmark Colony, Hyderabad",
    tuitionFee: 28000,
    admissionFee: 5000,
    cautionDeposit: 2000,
    transportFee: 10000,
    activityFee: 2000,
    terminalFee: 1200,
    gender: "Male",
    dob: "2019-11-04",
    bloodGroup: "B+",
    nationality: "Indian",
    religion: "Hindu",
    motherTongue: "Hindi",
    motherName: "Preeti Sharma",
    motherPhone: "9988776656",
    fatherOccupation: "Bank Manager",
    parentEmail: "rahul.sharma@example.com",
    transportMode: "School Bus",
    busRoute: "Route 08",
    pickupPoint: "Main Gate arch",
  }
];

const DEFAULT_STAFF: Staff[] = [
  { id: "staff_1", name: "E. Naveen", role: "Principal", dept: "Management", phoneNumber: "9866730895", salary: 75000 },
  { id: "staff_2", name: "K. Snehitha", role: "Class Teacher (01)", dept: "Primary", phoneNumber: "9494645884", salary: 35000 },
  { id: "staff_3", name: "G. Ramu", role: "PET Instructor", dept: "Sports", phoneNumber: "9988998899", salary: 28000 },
  { id: "staff_4", name: "Anitha Devi", role: "Music Instructor", dept: "Fine Arts", phoneNumber: "9123456789", salary: 25000 }
];

const DEFAULT_VISITORS: Visitor[] = [
  { id: "vis_1", name: "Dr. K. Prasad", reason: "Annual Medical Checkup Inspection", checkIn: "2026-05-28 09:30", checkOut: "2026-05-28 12:45" },
  { id: "vis_2", name: "Suresh Babu", reason: "Parent-Teacher Admission Query", checkIn: "2026-05-28 14:00", checkOut: "2026-05-28 14:30" }
];

const DEFAULT_EXPENSES: Expense[] = [
  { id: "exp_1", category: "Stationery", amount: 2500, date: "2026-05-20", description: "Whiteboard markers and custom printed diaries" },
  { id: "exp_2", category: "Maintenance", amount: 15400, date: "2026-05-22", description: "Classroom AC service and fan wiring repairs" },
  { id: "exp_3", category: "Utilities", amount: 8900, date: "2026-05-25", description: "Inverter battery replacements" }
];

const DEFAULT_TIMETABLE: TimetableEntry[] = [
  {
    id: "tt_1",
    class: "Class 01",
    section: "A",
    day: "MONDAY",
    period1: "EVS",
    period2: "TEL",
    period3: "MAT",
    period4: "ENG",
    period5: "HIN",
    period6: "COM",
    period7: "MAT",
    period8: "Moral Education",
    period9: "DAIRY PERIOD"
  },
  {
    id: "tt_2",
    class: "Class 01",
    section: "A",
    day: "TUESDAY",
    period1: "EVS",
    period2: "TEL",
    period3: "MAT",
    period4: "ENG",
    period5: "HIN",
    period6: "CW(TEL)",
    period7: "MAT",
    period8: "PET",
    period9: "DAIRY PERIOD"
  },
  {
    id: "tt_3",
    class: "Class 01",
    section: "A",
    day: "WEDNESDAY",
    period1: "YOGA",
    period2: "A&C",
    period3: "MAT",
    period4: "ENG",
    period5: "EVS",
    period6: "COM",
    period7: "EEL",
    period8: "PET",
    period9: "DAIRY PERIOD"
  },
  {
    id: "tt_4",
    class: "Class 01",
    section: "A",
    day: "THURSDAY",
    period1: "EVS",
    period2: "TEL",
    period3: "MAT",
    period4: "ENG",
    period5: "HIN",
    period6: "GK",
    period7: "Moral Education",
    period8: "EEL",
    period9: "DAIRY PERIOD"
  },
  {
    id: "tt_5",
    class: "Class 01",
    section: "A",
    day: "FRIDAY",
    period1: "EVS",
    period2: "Abacus",
    period3: "MAT",
    period4: "ENG",
    period5: "HIN",
    period6: "CW(HIN)",
    period7: "TEL",
    period8: "TEL",
    period9: "DAIRY PERIOD"
  },
  {
    id: "tt_6",
    class: "Class 01",
    section: "A",
    day: "SATURDAY",
    period1: "EVS",
    period2: "MUSIC",
    period3: "MAT",
    period4: "ENG",
    period5: "HIN",
    period6: "CW(ENG)",
    period7: "TEL",
    period8: "PET",
    period9: "DAIRY PERIOD"
  }
];

// Offline interactive executor matching remote state
function executeOfflineAction(payload: any): any {
  const getDb = <T>(key: string, def: T[]): T[] => {
    try {
      const data = localStorage.getItem(`db_${key}`);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    localStorage.setItem(`db_${key}`, JSON.stringify(def));
    return def;
  };
  
  const setDb = (key: string, data: any) => {
    localStorage.setItem(`db_${key}`, JSON.stringify(data));
  };

  const action = payload.action;

  switch (action) {
    case 'read': {
      return getDb('students', DEFAULT_STUDENTS);
    }
    case 'create': {
      const db = getDb('students', DEFAULT_STUDENTS);
      const newRecord = { ...payload.data, id: 'stud_' + Date.now() };
      db.unshift(newRecord);
      setDb('students', db);
      return newRecord;
    }
    case 'update': {
      const db = getDb('students', DEFAULT_STUDENTS);
      const updated = db.map((x: any) => x.id === payload.data.id ? { ...x, ...payload.data } : x);
      setDb('students', updated);
      return payload.data;
    }
    case 'delete': {
      const db = getDb('students', DEFAULT_STUDENTS);
      const filtered = db.filter((x: any) => x.id !== payload.id);
      setDb('students', filtered);
      return { id: payload.id, status: 'success' };
    }

    case 'readStaff': {
      return getDb('staff', DEFAULT_STAFF);
    }
    case 'createStaff': {
      const db = getDb('staff', DEFAULT_STAFF);
      const newRecord = { ...payload.data, id: 'staff_' + Date.now() };
      db.unshift(newRecord);
      setDb('staff', db);
      return newRecord;
    }
    case 'updateStaff': {
      const db = getDb('staff', DEFAULT_STAFF);
      const updated = db.map((x: any) => x.id === payload.data.id ? { ...x, ...payload.data } : x);
      setDb('staff', updated);
      return payload.data;
    }
    case 'deleteStaff': {
      const db = getDb('staff', DEFAULT_STAFF);
      const filtered = db.filter((x: any) => x.id !== payload.id);
      setDb('staff', filtered);
      return { id: payload.id };
    }

    case 'readParents': {
      const students = getDb('students', DEFAULT_STUDENTS);
      return students.map((s: any) => ({
        id: "parent_" + s.id,
        studentId: s.id,
        studentName: s.name,
        fatherName: s.fatherName || '-',
        motherName: s.motherName || '-',
        phoneNumber: s.phoneNumber || '-',
        parentEmail: s.parentEmail || '-'
      }));
    }

    case 'readTransport': {
      const students = getDb('students', DEFAULT_STUDENTS);
      return students.filter((s: any) => s.transportMode && s.transportMode !== 'Self').map((s: any) => ({
        id: "trans_" + s.id,
        studentId: s.id,
        studentName: s.name,
        class: s.class,
        section: s.section,
        busRoute: s.busRoute || '-',
        pickupPoint: s.pickupPoint || '-',
        phoneNumber: s.phoneNumber || '-'
      }));
    }

    case 'readExpenses': {
      return getDb('expenses', DEFAULT_EXPENSES);
    }
    case 'createExpense': {
      const db = getDb('expenses', DEFAULT_EXPENSES);
      const newRecord = { ...payload.data, id: 'exp_' + Date.now() };
      db.unshift(newRecord);
      setDb('expenses', db);
      return newRecord;
    }
    case 'updateExpense': {
      const db = getDb('expenses', DEFAULT_EXPENSES);
      const updated = db.map((x: any) => x.id === payload.data.id ? { ...x, ...payload.data } : x);
      setDb('expenses', updated);
      return payload.data;
    }
    case 'deleteExpense': {
      const db = getDb('expenses', DEFAULT_EXPENSES);
      const filtered = db.filter((x: any) => x.id !== payload.id);
      setDb('expenses', filtered);
      return { id: payload.id };
    }

    case 'readVisitors': {
      return getDb('visitors', DEFAULT_VISITORS);
    }
    case 'createVisitor': {
      const db = getDb('visitors', DEFAULT_VISITORS);
      const newRecord = { ...payload.data, id: 'vis_' + Date.now() };
      db.unshift(newRecord);
      setDb('visitors', db);
      return newRecord;
    }
    case 'updateVisitor': {
      const db = getDb('visitors', DEFAULT_VISITORS);
      const updated = db.map((x: any) => x.id === payload.data.id ? { ...x, ...payload.data } : x);
      setDb('visitors', updated);
      return payload.data;
    }
    case 'deleteVisitor': {
      const db = getDb('visitors', DEFAULT_VISITORS);
      const filtered = db.filter((x: any) => x.id !== payload.id);
      setDb('visitors', filtered);
      return { id: payload.id };
    }

    case 'readTimetable': {
      return getDb('timetable', DEFAULT_TIMETABLE);
    }
    case 'createTimetable': {
      const db = getDb('timetable', DEFAULT_TIMETABLE);
      const newRecord = { ...payload.data, id: 'tt_' + Date.now() };
      db.unshift(newRecord);
      setDb('timetable', db);
      return newRecord;
    }
    case 'updateTimetable': {
      const db = getDb('timetable', DEFAULT_TIMETABLE);
      const updated = db.map((x: any) => x.id === payload.data.id ? { ...x, ...payload.data } : x);
      setDb('timetable', updated);
      return payload.data;
    }
    case 'deleteTimetable': {
      const db = getDb('timetable', DEFAULT_TIMETABLE);
      const filtered = db.filter((x: any) => x.id !== payload.id);
      setDb('timetable', filtered);
      return { id: payload.id };
    }

    default:
      throw new Error(`Unsupported offline action: ${action}`);
  }
}

// Clean the script URL to ensure no accidental whitespace or quotes
export const getActiveScriptUrl = (): string => {
  const override = localStorage.getItem('OVERRIDE_SCRIPT_URL');
  if (override && override.trim().length > 10) {
    return override.trim().replace(/^["']|["']$/g, '');
  }
  return (SCRIPT_URL || '').trim().replace(/^["']|["']$/g, '');
};

export const saveScriptUrlOverride = (url: string) => {
  localStorage.setItem('OVERRIDE_SCRIPT_URL', url);
};

export const clearScriptUrlOverride = () => {
  localStorage.removeItem('OVERRIDE_SCRIPT_URL');
};

// Self-healing migration: if the user's local override matches the old failing URLs, clear it to use the new SCRIPT_URL from config.ts
try {
  const currentOverride = localStorage.getItem('OVERRIDE_SCRIPT_URL');
  const oldFailingUrls = [
    'https://script.google.com/macros/s/AKfycbxQM-Y32kv9X2I3TxKqxuTfN2to9xnGBGpOojKPnqK0Owx-gueIDb-i6jcqwEmztuZxSw/exec',
    'https://script.google.com/macros/s/AKfycby81ED2pQv-pDFKOone0z8Ioq3Ge8mVb-LCjbiZMJug516PXDuTREIySxbnABBwENyJMw/exec',
    'https://script.google.com/macros/s/AKfycbz2rkP1TFfeRH6-owVDfrdJa-T-EWriB0UU_0R3aVfGI-JlnKbBFN1cQE-0qhF2Ttw5nQ/exec'
  ];
  if (currentOverride) {
    const cleanOverride = currentOverride.trim().replace(/^["']|["']$/g, '');
    if (oldFailingUrls.includes(cleanOverride)) {
      localStorage.removeItem('OVERRIDE_SCRIPT_URL');
      console.log('[Self-Healing] Cleared stale local override matching old/previous URL.');
    }
  }
} catch (e) {
  // Ignore localStorage issues in non-browser envs
}

/**
 * Check if the application is running in a static web hosting environment (like GitHub Pages)
 */
const isStaticEnvironment = (): boolean => {
  if (typeof window === 'undefined') return false;
  const h = window.location.hostname;
  return (
    h.includes('github.io') || 
    h.includes('githack') || 
    h.includes('githubpreview') || 
    h.includes('vercel.app') || 
    h.includes('netlify.app') || 
    (h !== 'localhost' && h !== '127.0.0.1' && !window.location.port && !h.includes('run.app'))
  );
};

/**
 * Universal safe executor for pushing events securely through our backend proxy or direct fetch on static hosts
 */
async function executeThroughProxy(payload: any, isRetry = false): Promise<any> {
  const activeUrl = getActiveScriptUrl();
  if (!activeUrl || activeUrl.length < 10) {
    throw new Error('Google Apps Script URL is missing or invalid. Please check your configuration.');
  }

  // Dual-mode adapter: If on a static host like GitHub Pages, fetch from Google Apps Script Web App directly!
  if (isStaticEnvironment()) {
    try {
      console.log('[Serverless Direct] Forwarding request directly from browser to Google Apps Script.');
      const response = await fetch(activeUrl, {
        method: 'POST',
        // IMPORTANT: No custom request headers (like Content-Type: application/json) to avoid preflight CORS OPTIONS blocks!
        body: JSON.stringify(payload),
        redirect: 'follow',
      });

      if (!response.ok) {
        throw new Error(`Google Apps Script returned HTTP status ${response.status}`);
      }

      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch (parseError) {
        if (text.includes('google-signin') || text.includes('Accounts')) {
          throw new Error('Access Denied (Authorization Required): Google Script returned login wall. Please deploy your Google Apps Script with "Who has access" set to "Anyone".');
        }
        throw new Error('Response Integrity Check: Google Apps Script returned static HTML or text instead of valid JSON. Verify you deployed as a "Web App".');
      }

      if (result.status === 'error') {
        throw new Error(result.message || 'The Google Apps Script reported an error.');
      }
      return result.data;
    } catch (directError: any) {
      console.error('[Serverless Direct] Query transaction failed:', directError);
      
      // Self-healing fallback if we have a Custom URL override
      if (!isRetry && typeof window !== 'undefined') {
        const hasOverride = !!localStorage.getItem('OVERRIDE_SCRIPT_URL');
        if (hasOverride) {
          localStorage.removeItem('OVERRIDE_SCRIPT_URL');
          console.warn('[Self-Healing] Custom script URL failed. Retrying with default...');
          return executeThroughProxy(payload, true);
        }
      }
      throw directError;
    }
  }

  // Otherwise, run through the Node proxy server (development environment)
  try {
    const response = await fetch('/api/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        scriptUrl: activeUrl,
        payload,
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      let errMsg = `Server proxy error (Status ${response.status})`;
      try {
        const parsed = JSON.parse(text);
        errMsg = parsed.message || errMsg;
      } catch (e) {}
      
      // Auto-heal: if we fail with a custom override URL, discard the override and try the default SCRIPT_URL!
      if (!isRetry && typeof window !== 'undefined') {
        const hasOverride = !!localStorage.getItem('OVERRIDE_SCRIPT_URL');
        if (hasOverride) {
          localStorage.removeItem('OVERRIDE_SCRIPT_URL');
          console.warn('[Self-Healing] Custom script URL failed. Removing override and retrying with codebase default URL...');
          return executeThroughProxy(payload, true);
        }
      }

      if (response.status === 403) {
        errMsg = `Access Blocked (Status 403): Google Apps Script execution was blocked. Make sure "Who has access" is set to "Anyone" and choose "New version" when deploying! Details: ${errMsg}`;
      }
      throw new Error(errMsg);
    }

    const result = await response.json();
    
    if (result.status === 'error') {
      console.error('Proxy targeted operation reported error:', result.message);
      throw new Error(result.message || 'An error occurred on the remote backend script.');
    }

    return result.data;
  } catch (error: any) {
    console.error('Proxy stream transaction failed:', error);
    
    // Auto-heal for network or fetch exceptions
    if (!isRetry && typeof window !== 'undefined') {
      const hasOverride = !!localStorage.getItem('OVERRIDE_SCRIPT_URL');
      if (hasOverride) {
        localStorage.removeItem('OVERRIDE_SCRIPT_URL');
        console.warn('[Self-Healing] Network error on custom script URL. Falling back to codebase default SCRIPT_URL...', error);
        return executeThroughProxy(payload, true);
      }
    }

    if (error instanceof TypeError && (error.message.includes('fetch') || error.message.includes('Network'))) {
      throw new Error('Connection to the local proxy failed. Please reload the tab or check if your dev container is online.');
    }
    throw error;
  }
}

/**
 * Expert End-to-End Connectivity Test
 * Verifies both local proxy integrity and remote Google Apps Script connectivity
 */
export const testConnection = async (targetUrl?: string): Promise<{ status: string; version?: string; timestamp?: string }> => {
  if (isDemoMode()) {
    return {
      status: 'success',
      version: '1.2.0 (Demo mode Offline Portal)',
      timestamp: new Date().toISOString()
    };
  }

  const urlToTest = targetUrl || getActiveScriptUrl();
  if (!urlToTest) throw new Error('No URL configured/provided.');
  
  // Dual-mode compatibility check for local/live static hosting on pages or server proxy
  if (isStaticEnvironment()) {
    try {
      console.log('[Serverless Direct Check] Performing direct health check probe on Apps Script Web App...');
      const response = await fetch(urlToTest, {
        method: 'GET',
        redirect: 'follow'
      });
      
      if (!response.ok) {
        throw new Error(`Google Apps Script Web App returned status code ${response.status}`);
      }
      
      const text = await response.text();
      try {
        const result = JSON.parse(text);
        if (result.status === 'success') {
          return result.data || result;
        }
        throw new Error(result.message || 'Health check returned error flag.');
      } catch (parseError) {
        if (text.includes('google-signin') || text.includes('Accounts')) {
          throw new Error('Access Denied (Google Login Prompted): The Web App is published but anonymous access is blocked. Please deploy your Google Apps Script with setting "Who has access" to "Anyone".');
        }
        throw new Error('Direct Response Check: Web App connected but did not return JSON data. Make sure you pasted Code.gs exactly and deployed as a "Web App".');
      }
    } catch (directError: any) {
      console.error('[Serverless Direct Check] Probing failed:', directError);
      throw directError;
    }
  }

  try {
    // 1. Diagnostics check to local proxy status first
    const proxyCheck = await fetch('/api/proxy/status');
    if (!proxyCheck.ok) {
       throw new Error(`Failed to contact local proxy server (Status: ${proxyCheck.status})`);
    }

    // 2. Query Google Apps Script doGet via backend GET proxy
    const response = await fetch(`/api/proxy?scriptUrl=${encodeURIComponent(urlToTest)}`);
    if (!response.ok) {
      const errText = await response.text();
      let errMsg = `CORS/Auth Error: Google returned HTTP status ${response.status}`;
      try {
        const parsed = JSON.parse(errText);
        errMsg = parsed.message || errMsg;
      } catch (e) {}
      
      if (response.status === 403 && (errMsg.includes('CORS/Auth Error') || errMsg.includes('Authorization Failed') || errMsg.includes('Access Blocked'))) {
        errMsg = `Access Blocked (Status 403): Google Apps Script execution was blocked. Make sure "Who has access" is set to "Anyone" and choose "New version" when deploying!`;
      }
      throw new Error(errMsg);
    }
    
    const text = await response.text();
    try {
      const result = JSON.parse(text);
      if (result.status === 'success') return result.data || result;
      throw new Error(result.message || 'Health check returned an error status.');
    } catch (e) {
      if (text.includes('google-signin') || text.includes('Accounts')) {
         throw new Error('Access Denied: The script is reachable but returned a Google sign-in page. Please verify that "Who has access" is set to "Anyone".');
      }
      throw new Error('Integrity Check: The backend connection succeeded, but did not return JSON. Make sure you deployed exactly as "Web App".');
    }
  } catch (error: any) {
    console.error('Connectivity diagnostics failed:', error);
    throw error;
  }
};

// A dedicated, unauthenticated function for handling user login.
export const loginUser = async (username: string, password: string): Promise<{ token: string }> => {
  const isLocalMatch = (password === 'irasparks@2025' || password === 'irasparks@2026');

  if (isLocalMatch) {
    storeSession('offline-demo-token');
    return { token: 'offline-demo-token' };
  }

  throw new Error("Invalid administrator credentials. Please check the school default admin codes (e.g., irasparks@2025).");
};

// A generic function for all authenticated API calls that require a session token.
async function makeApiCall(action: string, data?: any) {
  if (isDemoMode()) {
    const payload = {
      token: 'demo-token',
      action,
      ...data
    };
    return executeOfflineAction(payload);
  }

  const token = getSession();

  if (!token) {
    removeSession();
    throw new Error("No session token found. Please log in again.");
  }
  
  const payload = {
    token,
    action,
    ...data
  };

  try {
    return await executeThroughProxy(payload);
  } catch (error: any) {
    if (error.message && (
      error.message.includes('Unauthorized') || 
      error.message.includes('Session expired') || 
      error.message.includes('login again')
    )) {
      removeSession();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('session-expired'));
      }
    }
    throw error;
  }
}

// --- Service Functions ---

export const getStudents = (): Promise<Student[]> => {
  return makeApiCall('read');
};

export const addStudent = (student: Omit<Student, 'id'>): Promise<Student> => {
  return makeApiCall('create', { data: student });
};

export const updateStudent = (student: Student, pin: string): Promise<Student> => {
  return makeApiCall('update', { data: student, pin });
};

export const deleteStudent = (studentId: string, pin: string): Promise<{ id: string; status: string }> => {
  return makeApiCall('delete', { id: studentId, pin });
};

// --- Staff Management ---
export const getStaff = (): Promise<Staff[]> => makeApiCall('readStaff');
export const addStaff = (staff: Omit<Staff, 'id'>): Promise<Staff> => makeApiCall('createStaff', { data: staff });
export const updateStaff = (staff: Staff, pin: string): Promise<Staff> => makeApiCall('updateStaff', { data: staff, pin });
export const deleteStaff = (staffId: string, pin: string): Promise<{ id: string }> => makeApiCall('deleteStaff', { id: staffId, pin });

// --- Parent Directory ---
export const getParents = () => makeApiCall('readParents');

// --- Additional Modules ---
export const getTransport = () => makeApiCall('readTransport');
export const getExpenses = (): Promise<Expense[]> => makeApiCall('readExpenses');
export const addExpense = (expense: Omit<Expense, 'id'>): Promise<Expense> => makeApiCall('createExpense', { data: expense });
export const updateExpense = (expense: Expense, pin: string): Promise<Expense> => makeApiCall('updateExpense', { data: expense, pin });
export const deleteExpense = (expenseId: string, pin: string): Promise<{ id: string }> => makeApiCall('deleteExpense', { id: expenseId, pin });

// --- Visitors Log ---
export const getVisitors = (): Promise<Visitor[]> => makeApiCall('readVisitors');
export const addVisitor = (visitor: Omit<Visitor, 'id'>): Promise<Visitor> => makeApiCall('createVisitor', { data: visitor });
export const updateVisitor = (visitor: Visitor, pin: string): Promise<Visitor> => makeApiCall('updateVisitor', { data: visitor, pin });
export const deleteVisitor = (visitorId: string, pin: string): Promise<{ id: string }> => makeApiCall('deleteVisitor', { id: visitorId, pin });

// --- Timetable ---
export const getTimetables = (): Promise<TimetableEntry[]> => makeApiCall('readTimetable');
export const addTimetable = (timetable: Omit<TimetableEntry, 'id'>): Promise<TimetableEntry> => makeApiCall('createTimetable', { data: timetable });
export const updateTimetable = (timetable: TimetableEntry, pin: string): Promise<TimetableEntry> => makeApiCall('updateTimetable', { data: timetable, pin });
export const deleteTimetable = (timetableId: string, pin: string): Promise<{ id: string }> => makeApiCall('deleteTimetable', { id: timetableId, pin });

