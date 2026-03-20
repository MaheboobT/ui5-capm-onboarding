using com.onboarding as db from '../db/schema';

service OnboardingService {

  entity Applicants as projection on db.Applicants;

}

annotate OnboardingService.Applicants with @(
  Capabilities.Insertable : true,
  Capabilities.Updatable  : true,
  Capabilities.Deletable  : false
);
