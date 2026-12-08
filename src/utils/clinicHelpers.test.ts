import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildClinicHash,
  buildFamilyVisitShareUrl,
  buildSanmatiWhatsAppUrl,
  computeBuoyancyStage,
  parseClinicHash,
  validateAppointmentForm,
} from './clinicHelpers.ts';

describe('Sanmati Clinic Pure Logic Helpers', () => {
  it('parses and builds GitHub Pages / static-safe hash routes cleanly', () => {
    assert.deepEqual(parseClinicHash(''), { page: 'home' });
    assert.deepEqual(parseClinicHash('#/aqua-therapy'), { page: 'aqua-therapy' });
    assert.deepEqual(parseClinicHash('#/services/chiropractic'), {
      page: 'services',
      serviceSlug: 'chiropractic',
    });
    assert.deepEqual(parseClinicHash('#/unknown-route'), { page: 'home' });

    assert.equal(buildClinicHash('home'), '#/');
    assert.equal(buildClinicHash('services', 'aqua-therapy'), '#/services/aqua-therapy');
    assert.equal(buildClinicHash('dossier'), '#/dossier');
  });

  it('validates Indian 10-digit mobile numbers and required appointment fields', () => {
    const valid = validateAppointmentForm({
      fullName: 'Ramesh Kulkarni',
      phone: '+91 98447 64551',
      service: 'Indoor Aqua Therapy / Hydrotherapy',
      preferredSlot: 'Morning (9:30 AM – 1:00 PM)',
      notes: 'Knee osteoarthritis pain on stairs',
    });
    assert.equal(valid.valid, true);
    assert.equal(valid.normalizedPhone, '+91 98447 64551');

    const invalid = validateAppointmentForm({
      fullName: 'A',
      phone: '12345',
      service: '',
      preferredSlot: '',
      notes: '',
    });
    assert.equal(invalid.valid, false);
    assert.ok(invalid.errors.fullName);
    assert.ok(invalid.errors.phone);
    assert.ok(invalid.errors.service);
    assert.ok(invalid.errors.preferredSlot);
  });

  it('generates encoded WhatsApp enquiry URL for Sanmati Clinic number', () => {
    const url = buildSanmatiWhatsAppUrl({
      fullName: 'Savita Deshpande',
      service: 'Lumbar Spine & Sciatica',
      preferredSlot: 'Evening (4:30 PM – 8:00 PM)',
    });
    assert.ok(url.startsWith('https://wa.me/919844764551?text='));
    assert.ok(url.includes('Savita%20Deshpande'));
    assert.ok(url.includes('Lumbar%20Spine'));
  });

  it('generates bilingual family visit & aqua prep WhatsApp share URLs', () => {
    const enUrl = buildFamilyVisitShareUrl('en');
    const knUrl = buildFamilyVisitShareUrl('kn');
    assert.ok(enUrl.startsWith('https://wa.me/?text='));
    assert.ok(enUrl.includes('Shanti%20Nagar'));
    assert.ok(enUrl.includes('98447'));
    assert.ok(knUrl.startsWith('https://wa.me/?text='));
    assert.ok(knUrl.includes(encodeURIComponent('ಸನ್ಮತಿ')));
  });

  it('maps hydrotherapy scroll progress accurately across 4 buoyancy chapters', () => {
    const s0 = computeBuoyancyStage(0.1);
    const s1 = computeBuoyancyStage(0.4);
    const s2 = computeBuoyancyStage(0.65);
    const s3 = computeBuoyancyStage(0.92);

    assert.equal(s0.chapterIndex, 0);
    assert.equal(s1.offloadPercent, 50);
    assert.equal(s2.offloadPercent, 70);
    assert.equal(s3.chapterIndex, 3);
  });
});
