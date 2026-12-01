// Reference TDD specification for Dirty Dozen payload checks against firestore.rules.
// Intended for verification with @firebase/rules-unit-testing when an emulator is running.
export const DIRTY_DOZEN_CASES = [
  'unauthenticated_read_users',
  'unauthenticated_write_consultations',
  'uid_mismatch_user_profile',
  'unverified_email_create_consultation',
  'identity_spoof_userId_consultation',
  'shadow_field_injection_isAdmin',
  'oversized_problemOrQuestion_string',
  'forged_client_createdAt_timestamp',
  'unfiltered_list_consultations',
  'cross_user_update_consultation',
  'immutable_userId_or_createdAt_tamper',
  'default_deny_unknown_collection',
] as const;
