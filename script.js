// Sample basic salaries are monthly amounts in Indian rupees.
const employees = [
  { id: "aanya", name: "Aanya Mehta", role: "HR Coordinator", basic: 30000 },
  { id: "rohan", name: "Rohan Verma", role: "Payroll Associate", basic: 45000 },
  { id: "isha", name: "Isha Kapoor", role: "HR Manager", basic: 60000 }
];

// Keep demo rates together so a beginner can find and change them easily.
const rates = {
  hra: 0.40,
  specialAllowance: 0.20,
  pf: 0.12,
  professionalTax: 200,
  estimatedIncomeTax: 0.05
};

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function formatMoney(amount) {
  return money.format(Math.round(amount));
}

function calculatePay(employee) {
  const hra = employee.basic * rates.hra;
  const specialAllowance = employee.basic * rates.specialAllowance;
  const gross = employee.basic + hra + specialAllowance;
  const pf = employee.basic * rates.pf;
  const incomeTax = gross * rates.estimatedIncomeTax;
  const deductions = pf + rates.professionalTax + incomeTax;
  const net = gross - deductions;

  return { hra, specialAllowance, gross, pf, incomeTax, deductions, net };
}

function showEmployee(employee) {
  const pay = calculatePay(employee);
  const takeHomePercent = Math.round((pay.net / pay.gross) * 100);
  const deductionPercent = 100 - takeHomePercent;

  document.getElementById("employee-badge").textContent = employee.name;
  document.getElementById("gross-pay").textContent = formatMoney(pay.gross);
  document.getElementById("net-pay").textContent = formatMoney(pay.net);
  document.getElementById("basic-pay").textContent = formatMoney(employee.basic);
  document.getElementById("hra").textContent = formatMoney(pay.hra);
  document.getElementById("special-allowance").textContent = formatMoney(pay.specialAllowance);
  document.getElementById("total-earnings").textContent = formatMoney(pay.gross);
  document.getElementById("pf").textContent = formatMoney(pay.pf);
  document.getElementById("professional-tax").textContent = formatMoney(rates.professionalTax);
  document.getElementById("income-tax").textContent = formatMoney(pay.incomeTax);
  document.getElementById("total-deductions").textContent = formatMoney(pay.deductions);
  document.getElementById("net-bar").style.width = `${takeHomePercent}%`;
  document.getElementById("deduction-bar").style.width = `${deductionPercent}%`;
  document.getElementById("bar-caption").textContent = `${takeHomePercent}% take-home`;
  document.getElementById("calculation-note").textContent =
    `Gross pay is ${formatMoney(employee.basic)} basic + ${formatMoney(pay.hra)} HRA + ${formatMoney(pay.specialAllowance)} special allowance. Subtract ${formatMoney(pay.deductions)} in example deductions to estimate ${formatMoney(pay.net)} take-home pay.`;
}

function addEmployeeOptions() {
  const list = document.getElementById("employee-list");

  employees.forEach((employee, index) => {
    const label = document.createElement("label");
    label.className = "employee-option";
    label.innerHTML = `
      <input type="radio" name="employee" value="${employee.id}" ${index === 0 ? "checked" : ""}>
      <span class="employee-content">
        <span class="avatar" aria-hidden="true">${employee.name.split(" ").map((part) => part[0]).join("")}</span>
        <span><span class="employee-name">${employee.name}</span><span class="employee-role">${employee.role}</span></span>
        <span class="employee-salary">${formatMoney(employee.basic)}<small class="d-block text-end fw-normal text-secondary">basic / month</small></span>
      </span>
    `;

    label.querySelector("input").addEventListener("change", () => showEmployee(employee));
    list.appendChild(label);
  });

  showEmployee(employees[0]);
}

addEmployeeOptions();
