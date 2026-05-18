const Employee = require('../models/Employee');

// POST /api/employees
exports.createEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.create(req.body);
    res.status(201).json(emp);
  } catch (err) {
    next(err);
  }
};

// GET /api/employees
exports.getEmployees = async (_req, res, next) => {
  try {
    const list = await Employee.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    next(err);
  }
};

// GET /api/employees/search?department=&minScore=&name=&sort=
exports.searchEmployees = async (req, res, next) => {
  try {
    const { department, minScore, name, sort } = req.query;
    const q = {};
    if (department) q.department = department;
    if (name) q.name = { $regex: name, $options: 'i' };
    if (minScore) q.performanceScore = { $gte: Number(minScore) };

    const sortMap = {
      score_desc: { performanceScore: -1 },
      score_asc: { performanceScore: 1 },
      exp_desc: { experience: -1 },
      name_asc: { name: 1 },
    };
    const list = await Employee.find(q).sort(sortMap[sort] || { createdAt: -1 });
    res.json(list);
  } catch (err) {
    next(err);
  }
};

// GET /api/employees/:id
exports.getEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    next(err);
  }
};

// PUT /api/employees/:id
exports.updateEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/employees/:id
exports.deleteEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee removed' });
  } catch (err) {
    next(err);
  }
};
