const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

  const { Applicants } = this.entities;

  // Before CREATE: validate + set meta fields
  this.before('CREATE', Applicants, (req) => {
    const { firstName, lastName, email, department, jobRole } = req.data;

    if (!firstName || !firstName.trim())
      return req.error(400, 'First Name is required.');
    if (!lastName || !lastName.trim())
      return req.error(400, 'Last Name is required.');
    if (!email || !email.trim())
      return req.error(400, 'Email is required.');
    if (!department)
      return req.error(400, 'Department is required.');
    if (!jobRole || !jobRole.trim())
      return req.error(400, 'Job Role is required.');

    req.data.status      = 'Submitted';
    req.data.submittedAt = new Date().toISOString();
  });

});
