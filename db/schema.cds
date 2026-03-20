namespace com.onboarding;

entity Applicants {
  key ID             : UUID;
      // Step 1 – Personal
      firstName      : String(50);
      lastName       : String(50);
      dateOfBirth    : Date;
      gender         : String(20);
      nationality    : String(50);
      // Step 2 – Contact
      email          : String(100);
      phone          : String(20);
      addressLine1   : String(100);
      city           : String(50);
      state          : String(50);
      pinCode        : String(10);
      // Step 3 – Employment
      department     : String(50);
      jobRole        : String(50);
      startDate      : Date;
      employmentType : String(20);
      reportingMgr   : String(100);
      // Meta
      status         : String(20) default 'Submitted';
      submittedAt    : Timestamp;
}
