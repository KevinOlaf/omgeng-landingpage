"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";

const copy = {
  th: {
    pill: "ช่วยเหลือ",
    title: "หน้าช่วยเหลือของรับจ่ายจด",
    intro:
      "หน้านี้รวบรวมข้อมูลสำคัญสำหรับการใช้งานรับจ่ายจด ทั้งวิธีเริ่มต้น คำแนะนำเบื้องต้น และลิงก์ไปยังหน้าที่เกี่ยวข้อง",
    items: [
      ["เริ่มต้นใช้งาน", "เริ่มจากเพิ่มรายรับหรือรายจ่ายรายการแรก ตั้งหมวดหมู่ที่ใช้บ่อย และกำหนดงบประมาณที่ต้องการติดตาม"],
      ["นำเข้าข้อมูลเดิม", "แอปรองรับการนำเข้าจากไฟล์ CSV และ XLSX เพื่อช่วยย้ายข้อมูลธุรกรรมเดิมเข้ามาได้สะดวกขึ้น"],
      ["สแกนสลิปและใบเสร็จ", "เพื่อให้ได้ผลลัพธ์ที่แม่นยำขึ้น ควรใช้ภาพที่คมชัด มีแสงเพียงพอ และตรวจสอบข้อมูลก่อนบันทึกทุกครั้ง"],
      ["เพิ่มรายการด้วยเสียง", "พูดเป็นภาษาไทยเพื่อเพิ่มรายการ แล้วตรวจสอบจำนวนเงิน หมวดหมู่ และวันที่ก่อนบันทึก"],
      ["งบประมาณและรายงาน PDF", "ตั้งงบประมาณรายวันหรือรายเดือน รับการแจ้งเตือนเมื่อใกล้เกินงบ และสร้างรายงาน PDF เพื่อสรุปหรือแชร์"],
      ["Vault และเป้าหมายการออม", "สร้าง Vault เพื่อติดตามเงินออม เป้าหมาย และสินทรัพย์ในที่เดียว"],
      ["ChatGPT Bridge", "เวอร์ชัน 1.1 รองรับการเชื่อมต่อ ChatGPT Bridge เป็นตัวเลือก (ไม่บังคับ) และเมื่อเปิดใช้ ข้อมูลการเงินที่เกี่ยวข้องจะถูกส่งไปยังเซิร์ฟเวอร์ ดูรายละเอียดในนโยบายความเป็นส่วนตัว"],
    ] as [string, string][],
    updateTitle: "สถานะเวอร์ชัน 1.1",
    update:
      "เวอร์ชัน 1.1 ถูกส่งเข้าสู่การตรวจสอบของ App Store แล้ว และจะเปิดให้อัปเดตเมื่อ Apple อนุมัติ หากยังไม่เห็นการอัปเดต โปรดตรวจสอบ App Store อีกครั้งภายหลัง",
    troubleshootTitle: "แก้ไขปัญหาเบื้องต้น",
    troubleshoot: [
      "สแกนไม่แม่น: ถ่ายภาพให้เห็นเอกสารทั้งใบ มีแสงพอ ไม่เบลอ และตรวจสอบข้อมูลก่อนบันทึก",
      "นำเข้าไฟล์ไม่ได้: ตรวจสอบว่าเป็นไฟล์ CSV หรือ XLSX และมีหัวคอลัมน์ วันที่ และจำนวนเงินครบ",
      "ไม่เห็นเวอร์ชันล่าสุด: อัปเดตแอปผ่าน App Store แล้วเปิดแอปใหม่",
      "ยังพบปัญหา: ส่งอีเมลหาเราพร้อมรุ่นอุปกรณ์ เวอร์ชัน iOS เวอร์ชันแอป และภาพหน้าจอ",
    ],
    productTitle: "ข้อมูลแอป",
    productItems: [
      "ชื่อแอป: รับจ่ายจด",
      "แพลตฟอร์ม: iPhone และ iPad (iOS)",
      "ฟีเจอร์หลัก: บันทึกรายรับรายจ่าย, เสียง, OCR, งบประมาณ, รายงาน PDF แบบละเอียด, นำเข้า/ส่งออก, Vault",
    ],
    guidanceTitle: "คำแนะนำเบื้องต้น",
    guidance:
      "หากผลลัพธ์จากการรู้จำเสียงหรือการสแกนยังไม่ตรงทั้งหมด ควรตรวจสอบและแก้ไขก่อนบันทึกทุกครั้ง โดยเฉพาะจำนวนเงิน หมวดหมู่ และวันที่",
    emailTitle: "อีเมลช่วยเหลือ",
    linksTitle: "ลิงก์ที่เกี่ยวข้อง",
    home: "หน้าแรก",
  },
  en: {
    pill: "Support",
    title: "Support for Budget Note",
    intro:
      "This page brings together essential Budget Note usage guidance, support information, and links to related pages.",
    items: [
      ["Getting started", "Begin by adding your first income or expense entry, setting core categories, and defining the budgets you want to track."],
      ["Importing previous data", "The app supports CSV and XLSX imports so users can migrate existing transaction history into the app."],
      ["Scanning slips and receipts", "For better results, use clear images with enough light and review extracted details before saving."],
      ["Voice entry", "Speak in Thai to add a transaction, then review the amount, category, and date before saving."],
      ["Budgets and PDF reports", "Set daily or monthly budgets, get alerts when spending nears the limit, and generate PDF reports to review or share."],
      ["Vaults and savings goals", "Use Vaults to track savings, goals, and assets in one place."],
      ["ChatGPT Bridge", "Version 1.1 adds optional ChatGPT Bridge support. When enabled, relevant financial data is sent to a server. See the Privacy Policy for details."],
    ] as [string, string][],
    updateTitle: "Version 1.1 status",
    update:
      "Version 1.1 has been submitted to App Store review and will be available as an update once Apple approves it. If you don't see it yet, check the App Store again later.",
    troubleshootTitle: "Troubleshooting",
    troubleshoot: [
      "Inaccurate scans: capture the whole document in good light without blur, and review details before saving.",
      "Import fails: make sure the file is CSV or XLSX with header columns, dates, and amounts.",
      "Can't see the latest version: update the app from the App Store and reopen it.",
      "Still stuck: email us with your device model, iOS version, app version, and a screenshot.",
    ],
    productTitle: "Product information",
    productItems: [
      "App name: Budget Note",
      "Platform: iPhone and iPad (iOS)",
      "Core features: income and expense logging, voice input, OCR, budgets, advanced PDF reports, import/export, Vaults",
    ],
    guidanceTitle: "Basic guidance",
    guidance:
      "If speech recognition or scan extraction is not fully accurate, users should review and correct the amount, category, and date before saving each transaction.",
    emailTitle: "Support email",
    linksTitle: "Related links",
    home: "Home / Marketing Page",
  },
};

export function SupportContent() {
  const { locale } = useLocale();
  const t = copy[locale];

  return (
    <main className="legal-wrap">
      <section className="support-hero">
        <span className="pill">{t.pill}</span>
        <h1 className="section-title" style={{ marginTop: 18 }}>
          {t.title}
        </h1>
        <p className="section-copy" style={{ marginTop: 14 }}>
          {t.intro}
        </p>
      </section>

      <section className="support-grid">
        {t.items.map(([title, body]) => (
          <article className="support-card glass" key={title}>
            <strong>{title}</strong>
            <p>{body}</p>
          </article>
        ))}
      </section>

      <section className="support-body glass" style={{ marginTop: 20 }}>
        <h2>{t.productTitle}</h2>
        <ul className="meta-list" style={{ marginTop: 14 }}>
          {t.productItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 style={{ marginTop: 24 }}>{t.updateTitle}</h2>
        <p>{t.update}</p>

        <h2 style={{ marginTop: 24 }}>{t.troubleshootTitle}</h2>
        <ul className="meta-list" style={{ marginTop: 14 }}>
          {t.troubleshoot.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 style={{ marginTop: 24 }}>{t.guidanceTitle}</h2>
        <p>{t.guidance}</p>

        <h2 style={{ marginTop: 24 }}>{t.emailTitle}</h2>
        <p>
          <a href="mailto:support@budget-note.com">support@budget-note.com</a>
        </p>

        <h2 style={{ marginTop: 24 }}>{t.linksTitle}</h2>
        <ul className="meta-list" style={{ marginTop: 14 }}>
          <li>
            <Link href="/">{t.home}</Link>
          </li>
          <li>
            <Link href="/privacy">{locale === "th" ? "นโยบายความเป็นส่วนตัว" : "Privacy Policy"}</Link>
          </li>
          <li>
            <Link href="/terms">{locale === "th" ? "ข้อกำหนดการใช้งาน" : "Terms of Use"}</Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
