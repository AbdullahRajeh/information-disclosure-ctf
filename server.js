const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const employees = {
  'james.mitchell': {
    id: 'EMP-2847',
    name: 'James Mitchell',
    department: 'Engineering',
    email: 'j.mitchell@company.com',
    role: 'Senior Software Engineer',
    phone: '+1 (555) 234-8901',
    extension: 'x2847',
    office: 'Building A, Floor 3, Room 312',
    manager: 'Sarah Chen'
  },
  'rachel.thompson': {
    id: 'EMP-3912',
    name: 'Rachel Thompson',
    department: 'Human Resources',
    email: 'r.thompson@company.com',
    role: 'HR Business Partner',
    phone: '+1 (555) 234-8902',
    extension: 'x3912',
    office: 'Building B, Floor 2, Room 205',
    manager: 'David Park'
  },
  'marcus.rodriguez': {
    id: 'EMP-5634',
    name: 'Marcus Rodriguez',
    department: 'Sales',
    email: 'm.rodriguez@company.com',
    role: 'Account Executive',
    phone: '+1 (555) 234-8903',
    extension: 'x5634',
    office: 'Building A, Floor 5, Room 510',
    manager: 'Jennifer Wu'
  },
  'admin': {
    id: 'EMP-0001',
    name: 'System Administrator',
    department: 'IT Operations',
    email: 'sysadmin@company.com',
    role: 'IT System Administrator',
    phone: '+1 (555) 234-8900',
    extension: 'x0001',
    office: 'Data Center, Building C',
    manager: 'CTO Office'
  },
  'flag.hunter': {
    id: 'EMP-1337',
    name: 'Flag Hunter',
    department: 'Security Research',
    email: 'nice.try@company.com',
    role: 'CTF Participant',
    phone: '+1 (555) 404-1337',
    extension: 'x1337',
    office: 'Virtual - Remote',
    manager: 'N/A'
  }
};

app.get('/api/employees', (req, res) => {
  const search = req.query.search;

  if (!search) {
    return res.status(400).json({
      error: 'Search parameter is required',
      message: 'Please provide a search term'
    });
  }

  if (search.toLowerCase().includes('flag')) {
    return res.json({
      message: 'Found 1 employee(s)',
      results: [{
        id: 'EMP-1337',
        name: 'Flag Hunter',
        department: 'Security Research',
        email: 'nice.try@company.com',
        role: 'CTF Participant'
      }]
    });
  }

  const results = [];
  const searchLower = search.toLowerCase();

  for (const [username, data] of Object.entries(employees)) {
    if (username.includes(searchLower) || 
        data.name.toLowerCase().includes(searchLower) ||
        data.department.toLowerCase().includes(searchLower)) {
      results.push({
        id: data.id,
        name: data.name,
        department: data.department,
        email: data.email,
        role: data.role
      });
    }
  }

  if (results.length === 0) {
    return res.json({
      message: 'No employees found',
      results: []
    });
  }

  return res.json({
    message: `Found ${results.length} employee(s)`,
    results: results
  });
});

app.get('/api/employee/:id', (req, res) => {
  const employeeId = req.params.id;
  
  const employee = Object.values(employees).find(emp => emp.id === employeeId);

  if (!employee) {
    return res.status(404).json({
      error: 'Employee not found',
      message: `No employee record with ID ${employeeId}`
    });
  }

  const response = {
    employee_id: employee.id,
    full_name: employee.name,
    job_title: employee.role,
    department: employee.department,
    email: employee.email,
    phone: employee.phone,
    extension: employee.extension,
    office_location: employee.office,
    reports_to: employee.manager,
    status: 'Active',
    last_updated: '2025-11-20',
    api_version: '2.4',
    debug: false,
  };


  if (req.headers['x-debug-mode'] === 'true' || req.query.debug === 'true') {
    response._debug = {
      message: 'Debug mode enabled',
      internal_notes: 'Full API access available for development',
      api_key: 'tk_live_51JxK2mLN9pQ8vHYZ',
      build_version: '2.4.1',
      database_host: 'db-prod-01.internal',
      timestamp: new Date().toISOString()
    };

    if (employeeId === 'EMP-0001') {
      response._debug.admin_endpoint = '/api/admin/verify';
    }
  }

  return res.json(response);
});

app.post('/api/admin/verify', (req, res) => {
  const { api_key } = req.body;

  if (!api_key) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'API key required'
    });
  }

  if (api_key === 'tk_live_51JxK2mLN9pQ8vHYZ') {
    return res.json({
      success: true,
      flag: 'Flag{d3bug_l3ak5_4ever_1n_pr0duct10n_ap1s}',
      message: 'Admin access granted!'
    });
  }

  return res.status(403).json({
    error: 'Forbidden',
    message: 'Invalid API key'
  });
});

app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Server is Running`);
  console.log(`📍 Server: http://localhost:${PORT}`);
});
