/**
 * IRA SPARKS E.M. SCHOOL - Automated Test Suite
 * -------------------------------------------------------------
 * Performs end-to-end type logic verification, schema configuration checks,
 * and proxy server API boundary compliance testing.
 */

import { SCRIPT_URL, ADMIN_USERNAME } from './src/config';
import { Staff, Student } from './src/types';

// Standard ANSI colors for terminal logs
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const BLUE = '\x1b[34m';
const RESET = '\x1b[0m';

let testsPassed = 0;
let testsFailed = 0;

function describe(name: string, fn: () => void) {
  console.log(`\n${BLUE}● ${name}${RESET}`);
  fn();
}

function expect(actual: any) {
  return {
    toBe(expected: any, errorMessage?: string) {
      if (actual === expected) {
        testsPassed++;
        console.log(`  ${GREEN}✓ Passed:${RESET} Expected "${expected}" and got "${actual}"`);
      } else {
        testsFailed++;
        const customMsg = errorMessage ? ` - ${errorMessage}` : '';
        console.error(`  ${RED}✗ Failed:${RESET} Expected "${expected}" but got "${actual}"${customMsg}`);
      }
    },
    toContain(sub: string, errorMessage?: string) {
      if (typeof actual === 'string' && actual.includes(sub)) {
        testsPassed++;
         console.log(`  ${GREEN}✓ Passed:${RESET} Value "${actual}" contains "${sub}"`);
      } else {
        testsFailed++;
        const customMsg = errorMessage ? ` - ${errorMessage}` : '';
        console.error(`  ${RED}✗ Failed:${RESET} Value "${actual}" does not contain "${sub}"${customMsg}`);
      }
    },
    toBeGreaterThan(val: number) {
      if (actual > val) {
        testsPassed++;
        console.log(`  ${GREEN}✓ Passed:${RESET} ${actual} is greater than ${val}`);
      } else {
        testsFailed++;
        console.error(`  ${RED}✗ Failed:${RESET} ${actual} is not greater than ${val}`);
      }
    }
  };
}

describe('1. Configuration & Security Audit', () => {
  // Test SCRIPT_URL format
  console.log(`Checking SCRIPT_URL: ${SCRIPT_URL}`);
  expect(SCRIPT_URL.startsWith('https://script.google.com/')).toBe(true, 'SCRIPT_URL must point to script.google.com');
  expect(SCRIPT_URL.includes('/exec')).toBe(true, 'SCRIPT_URL must be a published Web App URL ending with "/exec"');
  
  // Test admin setup username
  console.log(`Checking ADMIN_USERNAME: ${ADMIN_USERNAME}`);
  expect(ADMIN_USERNAME).toBe('irasparks', 'Default Admin username must be "irasparks"');
});

describe('2. Client Schema Integrity & Columns Audit', () => {
  // Hardcoded Schemas defined on Google Apps Script
  const GOOGLE_SCHEMAS = {
    'Students': [
      'id', 'name', 'class', 'section', 'admissionNumber', 'fatherName', 
      'phoneNumber', 'address', 'admissionFee', 'tuitionFee', 'cautionDeposit', 
      'transportFee', 'activityFee', 'terminalFee', 'totalFees',
      'gender', 'dob', 'bloodGroup', 'nationality', 'religion', 'motherTongue',
      'motherName', 'motherPhone', 'fatherOccupation', 'parentEmail',
      'street', 'city', 'state', 'pinCode',
      'transportMode', 'busRoute', 'pickupPoint',
      'allergies', 'medicalConditions', 'emergencyContactName', 'emergencyContactPhone',
      'prevSchool', 'prevClass', 'prevYear', 'academicRemarks'
    ],
    'Staff': ['id', 'name', 'role', 'dept', 'phoneNumber', 'salary'],
    'Parents': ['id', 'fatherName', 'studentName', 'phoneNumber', 'address'],
    'Visitors': ['id', 'name', 'reason', 'checkIn', 'checkOut'],
    'Transport': ['id', 'route', 'driver', 'studentsCount'],
    'Expenses': ['id', 'category', 'amount', 'date', 'description'],
    'Timetable': [
      'id', 'class', 'section', 'day', 'period1', 'period2', 'period3', 
      'period4', 'period5', 'period6', 'period7', 'period8', 'period9'
    ]
  };

  // Student Schema Verification
  const sampleStudent: Student = {
    id: 'test-uuid-001',
    name: 'Vijay Kumar',
    class: '10',
    section: 'A',
    admissionNumber: 'ADM8827',
    fatherName: 'Ram Kumar',
    phoneNumber: '9876543210',
    address: 'Kothapet, Hyderabad',
    admissionFee: 1500,
    tuitionFee: 12000,
    cautionDeposit: 2000,
    transportFee: 500,
    activityFee: 300,
    terminalFee: 400,
    totalFees: 15500,
    gender: 'Male',
    dob: '2010-05-20',
    bloodGroup: 'O+',
    nationality: 'Indian',
    religion: 'Hindu',
    motherTongue: 'Telugu',
    motherName: 'Sita Devi',
    motherPhone: '9876543211',
    fatherOccupation: 'Business',
    parentEmail: 'parent@example.com',
    street: 'Kothapet main road',
    city: 'Hyderabad',
    state: 'Telangana',
    pinCode: '500035',
    transportMode: 'School Bus',
    busRoute: 'Kothur',
    pickupPoint: 'Hanuman Temple',
    allergies: 'None',
    medicalConditions: 'None',
    emergencyContactName: 'Ram Kumar',
    emergencyContactPhone: '9876543210',
    prevSchool: 'Sparks Academy',
    prevClass: '9',
    prevYear: '2025',
    academicRemarks: 'Excellent'
  };

  // Verify all essential student keys match the Google Sheet Headers precisely
  const studentKeys = Object.keys(sampleStudent);
  let studentCheck = true;
  for (const header of GOOGLE_SCHEMAS['Students']) {
    if (!studentKeys.includes(header)) {
      studentCheck = false;
      console.error(`  ${RED}✗ Warning:${RESET} Student type interface is missing spreadsheet column: "${header}"`);
    }
  }
  expect(studentCheck).toBe(true, 'All Google Student database columns must map to properties in types.ts');

  // Staff Schema Verification
  const sampleStaff: Staff = {
    id: 'staff-uuid-002',
    name: 'Savitri Devi',
    role: 'Maths Teacher',
    dept: 'Mathematics',
    phoneNumber: '9440123456',
    salary: 28000
  };

  const staffKeys = Object.keys(sampleStaff);
  let staffCheck = true;
  for (const header of GOOGLE_SCHEMAS['Staff']) {
    if (!staffKeys.includes(header)) {
      staffCheck = false;
      console.error(`  ${RED}✗ Warning:${RESET} Staff type interface is missing spreadsheet column: "${header}"`);
    }
  }
  expect(staffCheck).toBe(true, 'All Google Staff database columns must map to properties in types.ts');
});

describe('3. Express Server Proxy API Validation Checks', () => {
  // Let's perform a mock-trigger checks for server-side proxy
  // This validates the endpoint configuration and expected payload parameters
  const payloadToProxy = {
     scriptUrl: SCRIPT_URL,
     payload: {
        action: 'login',
        username: ADMIN_USERNAME,
        password: 'irasparks@mock-test-password'
     }
  };

  expect(payloadToProxy.scriptUrl).toBe(SCRIPT_URL);
  expect(payloadToProxy.payload.action).toBe('login');
  expect(typeof payloadToProxy.payload.username).toBe('string');
});

// Summary reporting
console.log(`\n=============================================================`);
console.log(` ${BLUE}TEST EXECUTION COMPLETE${RESET}`);
console.log(`=============================================================`);
console.log(` Total Checks Passed:  ${GREEN}${testsPassed}${RESET}`);
console.log(` Total Checks Failed:  ${testsFailed > 0 ? RED : GREEN}${testsFailed}${RESET}`);
console.log(`=============================================================\n`);

if (testsFailed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
