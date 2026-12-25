import { test } from "node:test";
import assert from "node:assert/strict";
import { getOpenStatus, formatHoursLong } from "@/lib/hours";
import type { HoursSchedule } from "@/lib/business-types";

const WEEKDAYS_8_TO_18: HoursSchedule = {
  mon: { open: "08:00", close: "18:00" },
  tue: { open: "08:00", close: "18:00" },
  wed: { open: "08:00", close: "18:00" },
  thu: { open: "08:00", close: "18:00" },
  fri: { open: "08:00", close: "18:00" },
  sat: { open: "09:00", close: "15:00" },
  sun: null,
};

// 2026-12-20 is a Sunday and 2026-12-21 a Monday (verified with Date.getDay),
// so "tomorrow" from Sunday is Monday, the first open day in the schedule above.
const sunday = (h: number, m = 0) => new Date(2026, 11, 20, h, m);
const monday = (h: number, m = 0) => new Date(2026, 11, 21, h, m);

test("open during business hours", () => {
  const s = getOpenStatus(WEEKDAYS_8_TO_18, monday(10, 30));
  assert.equal(s.isOpen, true);
  assert.equal(s.label, "Open now");
  assert.equal(s.detail, "Closes at 6 PM");
});

test("closed before opening, and says when it opens today", () => {
  const s = getOpenStatus(WEEKDAYS_8_TO_18, monday(7, 0));
  assert.equal(s.isOpen, false);
  assert.equal(s.detail, "Opens at 8 AM");
});

test("closing time is exclusive — 18:00 sharp is closed", () => {
  assert.equal(getOpenStatus(WEEKDAYS_8_TO_18, monday(18, 0)).isOpen, false);
  assert.equal(getOpenStatus(WEEKDAYS_8_TO_18, monday(17, 59)).isOpen, true);
});

test("opening time is inclusive — 08:00 sharp is open", () => {
  assert.equal(getOpenStatus(WEEKDAYS_8_TO_18, monday(8, 0)).isOpen, true);
});

test("on a closed day it points at the next open day", () => {
  const s = getOpenStatus(WEEKDAYS_8_TO_18, sunday(12, 0));
  assert.equal(s.isOpen, false);
  assert.equal(s.detail, "Opens 8 AM tomorrow");
});

test("after closing it points at tomorrow", () => {
  const s = getOpenStatus(WEEKDAYS_8_TO_18, monday(20, 0));
  assert.equal(s.isOpen, false);
  assert.equal(s.detail, "Opens 8 AM tomorrow");
});

test("a span across midnight counts as open after midnight", () => {
  const lateNight: HoursSchedule = {
    mon: { open: "20:00", close: "02:00" },
    tue: { open: "20:00", close: "02:00" },
    wed: null, thu: null, fri: null, sat: null, sun: null,
  };
  assert.equal(getOpenStatus(lateNight, monday(23, 0)).isOpen, true);
  assert.equal(getOpenStatus(lateNight, monday(1, 0)).isOpen, true);
  assert.equal(getOpenStatus(lateNight, monday(10, 0)).isOpen, false);
});

test("every day closed falls back instead of looping", () => {
  const never: HoursSchedule = {
    mon: null, tue: null, wed: null, thu: null, fri: null, sat: null, sun: null,
  };
  const s = getOpenStatus(never, monday(10, 0));
  assert.equal(s.isOpen, false);
  assert.equal(s.detail, "Hours unavailable");
});

test("formatHoursLong collapses consecutive identical days", () => {
  assert.deepEqual(formatHoursLong(WEEKDAYS_8_TO_18), [
    { label: "Monday–Friday", value: "8 AM – 6 PM", closed: false },
    { label: "Saturday", value: "9 AM – 3 PM", closed: false },
    { label: "Sunday", value: "Closed", closed: true },
  ]);
});

test("formatHoursLong keeps a single day uncollapsed and marks closed days", () => {
  const rows = formatHoursLong({
    mon: { open: "09:00", close: "17:30" },
    tue: null, wed: null,
    thu: { open: "09:00", close: "17:30" },
    fri: { open: "09:00", close: "17:30" },
    sat: null, sun: null,
  });
  assert.deepEqual(rows, [
    { label: "Monday", value: "9 AM – 5:30 PM", closed: false },
    { label: "Tuesday–Wednesday", value: "Closed", closed: true },
    { label: "Thursday–Friday", value: "9 AM – 5:30 PM", closed: false },
    { label: "Saturday–Sunday", value: "Closed", closed: true },
  ]);
});

test("midnight and noon format as 12 AM / 12 PM, not 0 or 24", () => {
  const rows = formatHoursLong({
    mon: { open: "00:00", close: "12:00" },
    tue: null, wed: null, thu: null, fri: null, sat: null, sun: null,
  });
  assert.equal(rows[0].value, "12 AM – 12 PM");
});
