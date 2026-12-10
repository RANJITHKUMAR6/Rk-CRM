module.exports = async function seedDemoData(models) {
  const { User, Employee, Department, Project, Asset, Attendance, Payslip, LeaveRequest, Deal } = models;

  try {
    // 1. Check if demo HR already exists so we don't duplicate data on restart
    const existingHR = await User.findOne({ email: "demo.hr@rk-crm.com" });
    if (existingHR) return;

    console.log("Seeding read-only demo accounts and sample data...");

    // 2. Create Sample Employees
    const emp1 = await Employee.findOneAndUpdate(
      { employeeId: "EMP-101" },
      { name: "Arjun Nair", department: "Engineering", position: "Full-Stack Developer", salary: 75000 },
      { upsert: true, new: true }
    );
    const emp2 = await Employee.findOneAndUpdate(
      { employeeId: "EMP-102" },
      { name: "Priya Sharma", department: "AI & Data", position: "ML Engineer", salary: 82000 },
      { upsert: true, new: true }
    );

    // 3. Create Demo Users (matches your README credentials)
    await User.findOneAndUpdate(
      { email: "demo.hr@rk-crm.com" },
      { password: "Demo@1234", role: "admin" },
      { upsert: true }
    );
    await User.findOneAndUpdate(
      { email: "demo.employee@rk-crm.com" },
      { password: "Demo@1234", role: "employee", employee: emp1._id },
      { upsert: true }
    );

    // 4. Create Departments
    await Department.findOneAndUpdate(
      { code: "ENG" },
      { name: "Engineering", head: "Arjun Nair", budget: 500000, description: "Core Product & Backend Systems" },
      { upsert: true }
    );
    await Department.findOneAndUpdate(
      { code: "AI" },
      { name: "AI & Automation", head: "Priya Sharma", budget: 350000, description: "LLM Pipelines & Workflow Automation" },
      { upsert: true }
    );

    // 5. Create Sample Project
    await Project.findOneAndUpdate(
      { code: "PRJ-01" },
      {
        title: "Enterprise RAG Knowledge Base",
        clientName: "FinTech Corp",
        department: "AI & Automation",
        assignedEmployees: [emp1._id, emp2._id],
        budget: 180000,
        startDate: "2026-10-01",
        deadline: "2026-12-30",
        status: "in-progress",
        progressPercentage: 70,
        description: "Offline document Q&A pipeline using Llama 3 and ChromaDB.",
        tasks: [
          { title: "Configure vector embeddings", completed: true, assignedTo: "Priya Sharma" },
          { title: "Build REST API endpoints", completed: true, assignedTo: "Arjun Nair" },
          { title: "Deploy staging environment", completed: false, assignedTo: "Arjun Nair" }
        ]
      },
      { upsert: true }
    );

    // 6. Create Sample Asset, Attendance, Payslip, Leave & CRM Deal
    await Asset.findOneAndUpdate(
      { assetTag: "AST-201" },
      { name: "MacBook Pro 14\"", category: "Laptop", serialNumber: "MBP-99281", assignedTo: emp1._id, status: "in-use" },
      { upsert: true }
    );

    const today = new Date().toISOString().split("T")[0];
    await Attendance.findOneAndUpdate(
      { employee: emp1._id, date: today },
      { clockIn: new Date(Date.now() - 4 * 3600 * 1000), status: "present", notes: "On time" },
      { upsert: true }
    );

    await Payslip.create({
      employee: emp1._id,
      month: "November 2026",
      baseSalary: 75000,
      allowances: 5000,
      deductions: 1500,
      workingDays: 26,
      presentDays: 25,
      missedDays: 1,
      autoDeduction: 2885,
      netPay: 75615
    });

    await LeaveRequest.create({
      employee: emp1._id,
      type: "Vacation",
      startDate: "2026-12-24",
      endDate: "2026-12-26",
      reason: "Year-end family trip",
      status: "pending"
    });

    await Deal.create({
      title: "AI Customer Support Automation",
      clientName: "RetailPlus India",
      value: 240000,
      stage: "negotiation",
      department: "AI & Automation",
      expectedCloseDate: "2026-12-20"
    });

    console.log("Demo seed completed successfully.");
  } catch (err) {
    console.error("Demo seed error:", err.message);
  }
};
