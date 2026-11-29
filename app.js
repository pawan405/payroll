// Starter records are shown the first time the page opens.
const starterEmployees = [
  { id: "aanya", name: "Aanya Mehta", role: "HR Coordinator", basic: 30000 },
  { id: "rohan", name: "Rohan Verma", role: "Payroll Associate", basic: 45000 },
  { id: "isha", name: "Isha Kapoor", role: "HR Manager", basic: 60000 }
];
const starterSettings = { hra: 40, allowance: 20, pf: 12, professionalTax: 200, taxRate: 5 };


function readSaved(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

let employees = readSaved("payrollEmployees", starterEmployees);
let settings = readSaved("payrollSettings", starterSettings);
let selectedEmployeeId = employees.length ? employees[0].id : null;
let editingEmployeeId = null;

const byId = (id) => document.getElementById(id);
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const money = (amount) => currency.format(Math.round(amount));

function saveData() {
  try {
    localStorage.setItem("payrollEmployees", JSON.stringify(employees));
    localStorage.setItem("payrollSettings", JSON.stringify(settings));
  } catch (error) {
    showMessage("Browser storage is unavailable. Changes will last until this page is closed.");
  }
}

function showMessage(message) {
  byId("statusMessage").textContent = message;
  if (message) {
    window.setTimeout(() => {
      if (byId("statusMessage").textContent === message) byId("statusMessage").textContent = "";
    }, 3500);
  }
}

function selectedEmployee() {
  return employees.find((employee) => employee.id === selectedEmployeeId);
}


function calculate(employee, payrollSettings = settings) {
  const basicPay = Number(employee.basic);

  const hra = basicPay * Number(payrollSettings.hra) / 100;
  const allowance = basicPay * Number(payrollSettings.allowance) / 100;

  const gross = basicPay + hra + allowance;

  const pf = basicPay * Number(payrollSettings.pf) / 100;
  const professionalTax = Number(payrollSettings.professionalTax);
  const tax = gross * Number(payrollSettings.taxRate) / 100;

  const deductions = pf + professionalTax + tax;

  const net = gross - deductions;

  return {
    hra,
    allowance,
    gross,
    pf,
    professionalTax,
    tax,
    deductions,
    net
  };
}

function renderEmployees() {
  const list = byId("employeeList");
  list.replaceChildren();

  employees.forEach((employee) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `employee-button${employee.id === selectedEmployeeId ? " active" : ""}`;
    button.setAttribute("aria-pressed", employee.id === selectedEmployeeId ? "true" : "false");
    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.textContent = employee.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
    const copy = document.createElement("span");
    copy.className = "employee-copy";
    const name = document.createElement("span");
    name.className = "employee-name";
    name.textContent = employee.name;
    const role = document.createElement("span");
    role.className = "employee-role";
    role.textContent = employee.role;
    copy.append(name, role);
    const salary = document.createElement("span");
    salary.className = "employee-salary";
    salary.textContent = money(employee.basic);
    const perMonth = document.createElement("small");
    perMonth.textContent = "basic / month";
    salary.appendChild(perMonth);
    button.append(avatar, copy, salary);
    button.addEventListener("click", () => {
      selectedEmployeeId = employee.id;
      renderEmployees();
      renderPayslip();
    });
    list.appendChild(button);
  });

  const hasEmployee = employees.length > 0;
  byId("editEmployeeButton").disabled = !hasEmployee;
  byId("deleteEmployeeButton").disabled = employees.length < 2;
}

function renderPayslip() {
  const employee = selectedEmployee();
  if (!employee) {
    byId("payslipTitle").textContent = "No employees yet";
    return;
  }

  const pay = calculate(employee);
  const netPercent = pay.gross > 0 ? Math.max(0, Math.min(100, (pay.net / pay.gross) * 100)) : 0;
  const deductionPercent = 100 - netPercent;
  const taxModeName = settings.taxRate === 5 ? "Demo estimate A" : "Demo estimate B";

  byId("payslipTitle").textContent = employee.name;
  byId("payslipSubtitle").textContent = `${employee.role} · Monthly salary breakdown`;
  byId("grossPay").textContent = money(pay.gross);
  byId("netPay").textContent = money(pay.net);
  byId("basicPay").textContent = money(employee.basic);
  byId("hraPay").textContent = money(pay.hra);
  byId("allowancePay").textContent = money(pay.allowance);
  byId("totalEarnings").textContent = money(pay.gross);
  byId("pfPay").textContent = money(pay.pf);
  byId("ptPay").textContent = money(pay.professionalTax);
  byId("taxPay").textContent = money(pay.tax);
  byId("totalDeductions").textContent = money(pay.deductions);
  byId("netBar").style.width = `${netPercent}%`;
  byId("deductionBar").style.width = `${deductionPercent}%`;
  byId("barLabel").textContent = `${Math.round(netPercent)}% take-home`;
  byId("calculationNote").textContent =
    `${money(employee.basic)} basic + ${money(pay.hra)} HRA (${settings.hra}%) + ${money(pay.allowance)} special allowance (${settings.allowance}%) = ${money(pay.gross)} gross. Subtract ${money(pay.pf)} PF, ${money(pay.professionalTax)} professional tax, and ${money(pay.tax)} ${taxModeName} (${settings.taxRate}% of gross) to get ${money(pay.net)} estimated net pay.`;
}

function fillSettingsForm() {
  byId("hraRate").value = settings.hra;
  byId("allowanceRate").value = settings.allowance;
  byId("pfRate").value = settings.pf;
  byId("professionalTax").value = settings.professionalTax;
  byId("taxMode").value = String(settings.taxRate);
}

function resetEmployeeForm() {
  editingEmployeeId = null;
  byId("employeeForm").reset();
  byId("employeeFormTitle").textContent = "Add employee";
  byId("saveEmployeeButton").textContent = "Save employee";
  byId("cancelEditButton").hidden = true;
}

byId("addEmployeeButton").addEventListener("click", () => {
  resetEmployeeForm();
  byId("employeeName").focus();
});

byId("employeeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!byId("employeeForm").reportValidity()) return;
  const employeeData = {
    name: byId("employeeName").value.trim(),
    role: byId("employeeRole").value.trim(),
    basic: Number(byId("employeeBasic").value)
  };
  if (!employeeData.name || !employeeData.role || !Number.isFinite(employeeData.basic) || employeeData.basic <= 0) {
    showMessage("Enter a name, job title, and positive monthly basic pay.");
    return;
  }

  if (editingEmployeeId) {
    employees = employees.map((employee) => employee.id === editingEmployeeId ? { ...employee, ...employeeData } : employee);
    showMessage("Employee details updated.");
  } else {
    const newEmployee = { id: `employee-${Date.now()}`, ...employeeData };
    employees.push(newEmployee);
    selectedEmployeeId = newEmployee.id;
    showMessage("Employee added.");
  }
  saveData();
  resetEmployeeForm();
  renderEmployees();
  renderPayslip();
});

byId("editEmployeeButton").addEventListener("click", () => {
  const employee = selectedEmployee();
  if (!employee) return;
  editingEmployeeId = employee.id;
  byId("employeeName").value = employee.name;
  byId("employeeRole").value = employee.role;
  byId("employeeBasic").value = employee.basic;
  byId("employeeFormTitle").textContent = "Edit employee";
  byId("saveEmployeeButton").textContent = "Save changes";
  byId("cancelEditButton").hidden = false;
  byId("employeeName").focus();
});

byId("cancelEditButton").addEventListener("click", resetEmployeeForm);

byId("deleteEmployeeButton").addEventListener("click", () => {
  const employee = selectedEmployee();
  if (!employee || employees.length < 2) return;
  if (!window.confirm(`Delete ${employee.name} from this browser?`)) return;
  employees = employees.filter((item) => item.id !== employee.id);
  selectedEmployeeId = employees[0].id;
  saveData();
  renderEmployees();
  renderPayslip();
  showMessage("Employee deleted.");
});

byId("settingsForm").addEventListener("input", () => {
  const form = byId("settingsForm");
  if (!form.reportValidity()) return;
  settings = {
    hra: Number(byId("hraRate").value),
    allowance: Number(byId("allowanceRate").value),
    pf: Number(byId("pfRate").value),
    professionalTax: Number(byId("professionalTax").value),
    taxRate: Number(byId("taxMode").value)
  };
  saveData();
  renderPayslip();
});

byId("printButton").addEventListener("click", () => window.print());

fillSettingsForm();
renderEmployees();
renderPayslip();
