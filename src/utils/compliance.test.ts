import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../data/ledgerline';
import {
  buildWhatsAppUrl,
  createInquiryReference,
  filterServicesByCategory,
  getComplianceChecklist,
  validateConsultationForm,
} from './compliance';

test('filterServicesByCategory returns all or matching subset', () => {
  assert.equal(filterServicesByCategory(SERVICES, 'all').length, 6);
  const licenses = filterServicesByCategory(SERVICES, 'licenses');
  assert.equal(licenses.length, 1);
  assert.equal(licenses[0].id, 'licenses-registrations');
  const incorporation = filterServicesByCategory(SERVICES, 'incorporation');
  assert.equal(incorporation.length, 1);
  assert.equal(incorporation[0].id, 'company-incorporation');
});

test('getComplianceChecklist tailors filings by entity type and toggles', () => {
  const pvtList = getComplianceChecklist({
    entityType: 'pvt-ltd',
    gstRegistered: true,
    handlesFood: true,
    importsOrExports: true,
  });
  const codes = pvtList.map((i) => i.code);
  assert.ok(codes.includes('GSTR-1'));
  assert.ok(codes.includes('AOC-4'));
  assert.ok(codes.includes('MGT-7'));
  assert.ok(codes.includes('FSSAI'));
  assert.ok(codes.includes('IEC'));

  const propSimple = getComplianceChecklist({
    entityType: 'proprietorship',
    gstRegistered: false,
    handlesFood: false,
    importsOrExports: false,
  });
  const propCodes = propSimple.map((i) => i.code);
  assert.ok(propCodes.includes('ITR-3 / 4'));
  assert.ok(!propCodes.includes('GSTR-1'));
  assert.ok(!propCodes.includes('AOC-4'));
  assert.ok(!propCodes.includes('FSSAI'));
});

test('validateConsultationForm allows blank optional email and checks invalid values', () => {
  const emptyErrors = validateConsultationForm({
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    service: '',
    entityType: 'Private Limited',
    message: 'Short',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.message);

  const validWithoutEmail = validateConsultationForm({
    fullName: 'Arjun Sharma',
    email: '',
    phone: '7691030839',
    service: 'GST Services',
    entityType: 'Private Limited',
    message: 'We need monthly GST return filing and bookkeeping support.',
  });
  assert.deepEqual(validWithoutEmail, {});
});

test('buildWhatsAppUrl formats digits and encodes message safely', () => {
  assert.equal(buildWhatsAppUrl('+91 76910 30839', ''), 'https://wa.me/917691030839');
  assert.equal(
    buildWhatsAppUrl('917691030839', 'Hello GST help'),
    'https://wa.me/917691030839?text=Hello%20GST%20help'
  );
});

test('createInquiryReference generates padded reference code', () => {
  assert.equal(createInquiryReference(42), 'LL-000042');
  assert.equal(createInquiryReference(987654), 'LL-987654');
});
