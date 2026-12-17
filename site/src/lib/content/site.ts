// Every visible string on the public site lives in this file. Routes and
// components import from here only; claims.md maps each section back to the
// source repo (D:\GitHub\backoffice) or marks it «ตัดทิ้ง».

export const repoUrl = 'https://github.com/Mikedev115/backoffice';
export const releasesUrl = `${repoUrl}/releases`;
export const licenseUrl = `${repoUrl}/blob/main/LICENSE`;
export const siteOrigin = 'https://mikedev115.github.io/backoffice';
export const fallbackVersion = '0.1.0';

export interface NavItem {
	href: string;
	label: string;
}

export interface LinkText {
	label: string;
	href: string;
	external?: boolean;
}

export const site = {
	name: 'หลังบ้าน',
	nameFull: 'หลังบ้าน (backoffice)',
	repoLabel: 'GitHub',
	skip: 'ข้ามไปที่เนื้อหาหลัก',
	navAria: 'เมนูหลัก',
	nav: [
		{ href: '/', label: 'หน้าแรก' },
		{ href: '/features/', label: 'ฟีเจอร์' },
		{ href: '/download/', label: 'ดาวน์โหลด' },
		{ href: '/docs/', label: 'เอกสาร' }
	] satisfies NavItem[],
	headerCta: { label: 'ดาวน์โหลด', href: '/download/' } satisfies LinkText,
	github: { label: 'GitHub', href: repoUrl, external: true } satisfies LinkText,
	meta: {
		home: {
			title: 'หลังบ้าน (backoffice) — ระบบหลังบ้านที่อยู่บนเครื่องคุณ',
			description:
				'ระบบหลังบ้านที่อยู่บนเครื่องคุณ — บัญชี 2 เล่ม เอกสารการค้าไทย 8 ชนิด รายงาน แจ้งเตือน และผู้ช่วย AI ทำงานบนข้อมูลชุดเดียวกัน.'
		},
		features: {
			title: 'ฟีเจอร์ — หลังบ้าน (backoffice)',
			description:
				'บัญชี 2 เล่ม เอกสารการค้าไทย 8 ชนิด รายงาน แจ้งเตือน ผู้ช่วย AI CLI และ HTTP API — ฟีเจอร์ทั้งหมดของหลังบ้าน และสิ่งที่ยังไม่ทำในรุ่น 0.1.0'
		},
		download: {
			title: 'ดาวน์โหลด — หลังบ้าน (backoffice)',
			description:
				'ดาวน์โหลดหลังบ้าน (backoffice) สำหรับ Windows และ Linux — ตัวติดตั้ง Windows, ไฟล์ portable และ SHA-256'
		},
		docs: {
			title: 'เอกสาร — หลังบ้าน (backoffice)',
			description: 'คู่มือติดตั้ง คำสั่ง bo ข้อมูลและความปลอดภัย และคำถามที่พบบ่อยของหลังบ้าน (backoffice)'
		},
		install: {
			title: 'ติดตั้งและอัปเดต — หลังบ้าน (backoffice)',
			description: 'วิธีติดตั้งหลังบ้านบน Windows และ Linux ที่เก็บข้อมูล การอัปเดต และการถอน'
		},
		cli: {
			title: 'คำสั่ง bo (CLI) — หลังบ้าน (backoffice)',
			description: 'ตารางคำสั่ง bo แบบย่อ ตัวอย่าง --json และ --db พร้อม HTTP API ในเครื่อง'
		},
		data: {
			title: 'ข้อมูล สำรอง และความปลอดภัย — หลังบ้าน (backoffice)',
			description:
				'ฐานข้อมูลไฟล์เดียว สำรองรายวัน 14 ชุด audit log soft delete token และการใช้ผ่าน tailnet'
		},
		faq: {
			title: 'คำถามที่พบบ่อย — หลังบ้าน (backoffice)',
			description: 'หลังบ้านคืออะไร ใช้ฟรีไหม ข้อมูลอยู่ที่ไหน ต้องตั้งค่าอะไรบ้าง และยังไม่ทำอะไรในรุ่น 0.1.0'
		},
		notFound: {
			title: 'ไม่พบหน้านี้ — หลังบ้าน (backoffice)',
			description: 'ไม่พบหน้าที่คุณเปิดในเว็บไซต์หลังบ้าน (backoffice)'
		}
	},
	footer: {
		blurb:
			'ระบบหลังบ้านที่อยู่บนเครื่องคุณ — บัญชี 2 เล่ม เอกสารการค้าไทย 8 ชนิด รายงาน แจ้งเตือน และผู้ช่วย AI ทำงานบนข้อมูลชุดเดียวกัน',
		groups: [
			{
				title: 'เว็บไซต์',
				links: [
					{ href: '/', label: 'หน้าแรก' },
					{ href: '/features/', label: 'ฟีเจอร์' },
					{ href: '/download/', label: 'ดาวน์โหลด' }
				] satisfies NavItem[]
			},
			{
				title: 'เอกสาร',
				links: [
					{ href: '/docs/', label: 'เอกสารทั้งหมด' },
					{ href: '/docs/install/', label: 'ติดตั้งและอัปเดต' },
					{ href: '/docs/cli/', label: 'คำสั่ง bo' },
					{ href: '/docs/data/', label: 'ข้อมูลและสำรอง' },
					{ href: '/docs/faq/', label: 'คำถามที่พบบ่อย' }
				] satisfies NavItem[]
			},
			{
				title: 'โปรเจกต์',
				links: [
					{ href: repoUrl, label: 'GitHub' },
					{ href: releasesUrl, label: 'Releases' },
					{ href: licenseUrl, label: 'สัญญาอนุญาต (LICENSE)' }
				] satisfies NavItem[]
			}
		],
		licenseTitle: 'สัญญาอนุญาต',
		license:
			'ใช้ฟรีสำหรับงานส่วนตัวและงานเชิงพาณิชย์ — ห้ามคัดลอก แก้ไข ดัดแปลง แจกจ่าย ขายต่อ หรือเปลี่ยนชื่อ',
		sourceNote: 'ซอร์สโค้ดไม่เปิดเผย · รีโปสาธารณะเก็บเอกสารและสัญญาอนุญาตเท่านั้น',
		copyright: '© 2026 Chayapol Promsavana (Mike) · All rights reserved'
	}
};

// ---------------------------------------------------------------- home

export interface SheetLine {
	description: string;
	qty: string;
	unitPrice: string;
	amount: string;
}

export const home = {
	hero: {
		eyebrow: 'ระบบหลังบ้านส่วนตัวสำหรับธุรกิจไทย',
		titleBefore: 'ระบบหลังบ้าน',
		titleAfter: 'ที่อยู่บนเครื่องคุณ',
		lead: 'บัญชี 2 เล่ม เอกสารการค้าไทย 8 ชนิด รายงาน แจ้งเตือน และผู้ช่วย AI ทำงานบนข้อมูลชุดเดียวกัน.',
		cta: { label: 'ดาวน์โหลด', href: '/download/' } satisfies LinkText,
		secondary: { label: 'ดูฟีเจอร์ทั้งหมด', href: '/features/' } satisfies LinkText,
		github: { label: 'ดูบน GitHub', href: repoUrl, external: true } satisfies LinkText,
		facts: [
			'ใช้ฟรีสำหรับงานส่วนตัวและงานเชิงพาณิชย์',
			'Windows 10/11 · Linux (beta)',
			'ข้อมูลอยู่ในเครื่องคุณ'
		],
		versionPrefix: 'รุ่นล่าสุด',
		sheet: {
			exampleTag: 'ตัวอย่าง',
			kindLabel: 'เอกสารการค้า',
			title: 'ใบเสนอราคา',
			numberLabel: 'เลขที่',
			number: 'QT-2026-0001',
			colDesc: 'รายการ',
			colQty: 'จำนวน',
			colUnit: 'หน่วยละ',
			colAmount: 'รวม',
			sellerLabel: 'ผู้ขาย',
			sellerName: 'บริษัท หนึ่งใบ สตูดิโอ จำกัด',
			sellerLines: [
				'123/45 ถนนตัวอย่าง แขวงตัวอย่าง เขตตัวอย่าง กรุงเทพฯ 10110',
				'เลขประจำตัวผู้เสียภาษี 0105561234567'
			],
			buyerLabel: 'ผู้ซื้อ',
			buyerName: 'บริษัท ตัวอย่าง จำกัด',
			buyerLines: [
				'99/1 ถนนทดสอบ แขวงทดสอบ เขตทดสอบ กรุงเทพฯ 10200',
				'เลขประจำตัวผู้เสียภาษี 0105567654321'
			],
			meta: [
				{ label: 'วันที่', value: '17 ธันวาคม 2569' },
				{ label: 'ยืนราคาถึง', value: '31 ธันวาคม 2569' },
				{ label: 'โปรเจกต์', value: 'พัฒนาเว็บไซต์' }
			],
			lines: [
				{
					description: 'งวดที่ 1 (30%) ออกแบบและวางระบบ',
					qty: '1',
					unitPrice: '30,000.00',
					amount: '30,000.00'
				},
				{
					description: 'งวดที่ 2 (40%) พัฒนาและติดตั้ง',
					qty: '1',
					unitPrice: '40,000.00',
					amount: '40,000.00'
				},
				{
					description: 'งวดที่ 3 (30%) ทดสอบและส่งมอบ',
					qty: '1',
					unitPrice: '30,000.00',
					amount: '30,000.00'
				}
			] satisfies SheetLine[],
			subtotalLabel: 'รวมเป็นเงิน',
			subtotal: '100,000.00',
			vatLabel: 'ภาษีมูลค่าเพิ่ม 7%',
			vat: '7,000.00',
			totalLabel: 'ยอดรวมทั้งสิ้น',
			total: '107,000.00',
			wordsLabel: 'จำนวนเงิน (ตัวอักษร)',
			words: 'หนึ่งแสนเจ็ดพันบาทถ้วน',
			signSeller: 'ผู้เสนอราคา',
			signBuyer: 'ผู้สั่งซื้อ',
			signDate: 'วันที่',
			footnote: 'เอกสารตัวอย่าง — ชื่อบริษัทและตัวเลขเป็นข้อมูลสมมติเพื่อสาธิต'
		}
	},
	story: {
		eyebrow: 'หนึ่งใบ เดินทั้งวงจร',
		title: 'ตั้งแต่ออกใบเสนอราคา ถึงปิดเดือน ในชุดข้อมูลเดียว',
		lead: 'เอกสารทุกใบต่อกันเป็นสาย: ใบเสนอราคาแปลงเป็นใบแจ้งหนี้ รับชำระแล้วออกใบเสร็จให้เอง — เลขที่ รายการ และยอดเงินชุดเดิมไม่ต้องกรอกซ้ำ ตัวเลขและชื่อในเอกสารเป็นตัวอย่าง',
		stepsNote: 'ทุกจุดติดป้าย «ตัวอย่าง» — ตัวเลขเป็นชุดสาธิตเดียวกับ smoke flow ของโปรเจกต์',
		steps: [
			{
				n: '01',
				kicker: 'ใบเสนอราคา',
				kind: 'ใบเสนอราคา',
				number: 'QT-2026-0001',
				title: 'ออกราคาเป็นงวด พร้อม VAT และจำนวนเงินเป็นตัวอักษร',
				body: 'แบ่งงานเป็น 3 งวด รวม 100,000 บาท ระบบคิด VAT 7% เป็น 7,000 บาท และรวมทั้งสิ้น 107,000 บาท พร้อมเขียนจำนวนเงินเต็มเป็นตัวอักษรไทยให้ในเอกสาร.',
				lines: [
					{ description: 'งวดที่ 1 (30%) ออกแบบและวางระบบ', meta: '1 × 30,000.00', amount: '30,000.00' },
					{ description: 'งวดที่ 2 (40%) พัฒนาและติดตั้ง', meta: '1 × 40,000.00', amount: '40,000.00' },
					{ description: 'งวดที่ 3 (30%) ทดสอบและส่งมอบ', meta: '1 × 30,000.00', amount: '30,000.00' }
				],
				totals: [
					{ label: 'รวมเป็นเงิน', value: '100,000.00' },
					{ label: 'VAT 7%', value: '7,000.00' },
					{ label: 'รวมทั้งสิ้น', value: '107,000.00', strong: true }
				],
				words: { label: 'จำนวนเงิน (ตัวอักษร)', value: 'หนึ่งแสนเจ็ดพันบาทถ้วน' },
				countTo: 107000,
				tag: 'ตัวอย่าง'
			},
			{
				n: '02',
				kicker: 'ใบแจ้งหนี้',
				kind: 'ใบแจ้งหนี้',
				number: 'INV-2026-0001',
				title: 'แปลงเอกสารต่อได้ทันที รายการและยอดเดิมครบ',
				body: 'แปลงใบเสนอราคาเป็นใบแจ้งหนี้ด้วยเลขที่รันใหม่ ระบบคัดลอกชื่อ ลูกค้า โปรเจกต์ และรายการมาให้ พร้อมกำหนดวันครบกำหนด.',
				lines: [
					{
						description: 'ตามใบเสนอราคา QT-2026-0001',
						meta: '3 งวด · ครบกำหนด 31 ธันวาคม 2569',
						amount: '107,000.00'
					}
				],
				totals: [
					{ label: 'VAT 7%', value: '7,000.00' },
					{ label: 'รวมทั้งสิ้น', value: '107,000.00', strong: true }
				],
				words: { label: 'สถานะ', value: 'ออกแล้ว · รอชำระ' },
				tag: 'ตัวอย่าง'
			},
			{
				n: '03',
				kicker: 'รับชำระ',
				kind: 'บันทึกรับชำระ',
				number: 'INV-2026-0001',
				title: 'บันทึกรับชำระบางส่วน 53,500 บาท',
				body: 'รับชำระบางส่วนผ่านการโอน ระบบสร้างรายการรายรับลงบัญชีให้ บันทึกยอดที่รับ และอัปเดตสถานะใบแจ้งหนี้เป็นชำระบางส่วนพร้อมยอดคงเหลือ.',
				lines: [
					{
						description: 'รับชำระจาก บริษัท ตัวอย่าง จำกัด',
						meta: 'โอนเงิน · อ้างอิง INV-2026-0001',
						amount: '53,500.00'
					}
				],
				totals: [
					{ label: 'รับชำระครั้งนี้', value: '53,500.00', strong: true },
					{ label: 'ยอดคงเหลือ', value: '53,500.00' }
				],
				words: { label: 'จำนวนเงิน (ตัวอักษร)', value: 'ห้าหมื่นสามพันห้าร้อยบาทถ้วน' },
				stamp: 'ชำระบางส่วน',
				tag: 'ตัวอย่าง'
			},
			{
				n: '04',
				kicker: 'ใบเสร็จรับเงิน',
				kind: 'ใบเสร็จรับเงิน',
				number: 'RC-2026-0001',
				title: 'ออกใบเสร็จรับเงินให้อัตโนมัติ',
				body: 'เมื่อบันทึกรับชำระ ระบบออกใบเสร็จรับเงินเลขที่ RC-2026-0001 ผูกกับใบแจ้งหนี้และรายการรับชำระเดิม — เลขที่รันแยกชนิดเอกสารและปีของวันที่เอกสาร.',
				lines: [
					{
						description: 'บริษัท ตัวอย่าง จำกัด',
						meta: 'ตามใบแจ้งหนี้ INV-2026-0001',
						amount: '53,500.00'
					}
				],
				totals: [{ label: 'จำนวนที่ได้รับ', value: '53,500.00', strong: true }],
				words: { label: 'จำนวนเงิน (ตัวอักษร)', value: 'ห้าหมื่นสามพันห้าร้อยบาทถ้วน' },
				tag: 'ตัวอย่าง'
			}
		],
		report: {
			kicker: 'รายงาน',
			title: 'ปิดเดือนจากข้อมูลชุดเดียวกัน',
			body: 'รายรับ รายจ่าย ลูกหนี้ และ VAT คำนวณจากรายการเงินและเอกสารจริง ไม่ต้องกรอกซ้ำ',
			rows: [
				{ label: 'รายรับเดือนนี้', value: '53,500.00' },
				{ label: 'ลูกหนี้คงเหลือ', value: '53,500.00' },
				{ label: 'VAT ขาย 7%', value: '7,000.00' }
			],
			note: 'ตัวเลขสาธิตจากเอกสารตัวอย่างชุดเดียวกัน',
			tag: 'ตัวอย่าง'
		}
	},
	statsAria: 'สามตัวเลขสำคัญ',
	stats: [
		{ value: '2', unit: 'เล่ม', label: 'บัญชีในระบบเดียว', note: 'ธุรกิจ และ ส่วนตัว แยกเล่มแต่ดูรวมได้' },
		{ value: '8', unit: 'ชนิด', label: 'เอกสารการค้าไทย', note: 'ใบเสนอราคา ถึงหนังสือรับรองหัก ณ ที่จ่าย' },
		{ value: '1', unit: 'CLI/API', label: 'กฎธุรกิจชุดเดียว', note: 'bo --json และ HTTP API ในเครื่อง' }
	],
	data: {
		eyebrow: 'ข้อมูลอยู่บนเครื่องคุณ',
		title: 'ฐานข้อมูลไฟล์เดียว สำรองเอง ตรวจย้อนหลังได้',
		lead: 'ทุกอย่างเก็บในเครื่องของคุณ ไม่มีเซิร์ฟเวอร์กลางและไม่ต้องสมัครบัญชี — เปิดแอปเมื่อไหร่ ข้อมูลก็อยู่ที่นั่น.',
		points: [
			{
				title: 'SQLite ไฟล์เดียว',
				text: 'ข้อมูลทั้งหมดอยู่ใน bo.db เดียว เก็บเงินเป็นจำนวนเต็มสตางค์และใช้กฎ VAT/WHT ชุดเดียวกันทุกทาง'
			},
			{
				title: 'สำรองรายวัน 14 ชุด',
				text: 'ตัวจัดตารางสำรองให้วันละไฟล์ เก็บ 14 ไฟล์ล่าสุด และสั่งสำรองเองได้ทุกเมื่อ'
			},
			{
				title: 'audit log และ soft delete',
				text: 'ทุกการแก้ข้อมูลหลักลง audit log ตรวจย้อนหลังได้ และลบแล้วกู้คืนได้'
			},
			{
				title: 'tailnet ได้ มี token กัน',
				text: 'loopback ใช้ได้ทันที เครื่องอื่นต้องมี token ที่แสดงครั้งเดียวและเก็บเฉพาะ hash'
			}
		],
		shot: {
			src: '/shots/dashboard.webp',
			alt: 'หน้าภาพรวมของหลังบ้าน v0.1.0 แสดงยอดเงินคงเหลือ การ์ดรายรับรายจ่ายเดือนนี้และปีนี้ กราฟรายเดือน และหมวดรายจ่าย',
			url: '127.0.0.1:7440/#/dashboard',
			caption: 'หน้าภาพรวมในแอป v0.1.0 — ถ่ายจากฐานข้อมูลตัวอย่าง'
		}
	},
	ai: {
		eyebrow: 'ผู้ช่วย AI บนข้อมูลชุดเดียวกัน',
		title: 'ถามเป็นภาษาไทย ให้ผู้ช่วยลงมือกับข้อมูลจริง',
		lead: 'ผู้ช่วยเรียกเครื่องมือกับข้อมูลในหลังบ้านได้ ทั้งอ่านและเขียน — เลือกโหมด confirm ให้ขออนุมัติทุกครั้งที่เขียนข้อมูล หรือโหมด auto ให้ทำต่อเลย.',
		points: [
			'ผู้ให้บริการในเครื่อง: llama.cpp, Ollama, LM Studio — หรือ API ภายนอกแบบกำหนดเอง 3 รูปแบบ',
			'เครื่องมือครบกลุ่ม: บัญชี/รายการเงิน เอกสาร ลูกค้า โปรเจกต์ รายงาน เตือนความจำ และตั้งค่า',
			'ค้นเว็บ/อ่านหน้าเว็บ, เฝ้าดูประกาศ (watch), skills, ความจำระยะยาว, ask_user, สร้างภาพ และค้นคว้าเอกสาร (RAG)'
		],
		shot: {
			src: '/shots/chat-approval.webp',
			alt: 'หน้าแชทของผู้ช่วย AI ในหลังบ้าน แสดงข้อความผู้ใช้และการ์ดอนุมัติเครื่องมือเขียนข้อมูลพร้อมตัวอย่างที่จะบันทึก',
			url: '127.0.0.1:7440/#/',
			caption: 'แชทผู้ช่วยกับการ์ดอนุมัติในโหมด confirm — ถ่ายจากฐานข้อมูลตัวอย่าง'
		},
		note: 'ใช้ผู้ให้บริการในเครื่อง ข้อมูลไม่ต้องออกจากเครื่อง — ถ้าเลือก API ภายนอก ข้อความที่ส่งจะออกจากเครื่องตามที่คุณตั้งค่า',
		browserAltPrefix: 'ภาพหน้าจอแอป: '
	},
	cta: {
		title: 'เริ่มใช้หลังบ้านของคุณวันนี้',
		lead: 'ดาวน์โหลดรุ่นล่าสุดสำหรับ Windows หรือ Linux ใช้ฟรีสำหรับงานส่วนตัวและงานเชิงพาณิชย์',
		primary: { label: 'ดาวน์โหลด', href: '/download/' } satisfies LinkText,
		secondary: { label: 'อ่านเอกสารการติดตั้ง', href: '/docs/install/' } satisfies LinkText
	}
};

export type Home = typeof home;

// ---------------------------------------------------------------- features

export interface Shot {
	src: string;
	alt: string;
	caption: string;
	url?: string;
}

export interface FeatureGroup {
	id: string;
	n: string;
	title: string;
	lead: string;
	points: string[];
	shot?: Shot;
	shot2?: Shot;
	code?: { label: string; lines: string[] };
}

export const features = {
	eyebrow: 'ฟีเจอร์',
	title: 'หลังบ้านครบใบเดียว ตั้งแต่งานเงินถึงผู้ช่วย AI',
	lead: 'เจ็ดกลุ่มงานที่ใช้ข้อมูลและกฎธุรกิจชุดเดียวกัน — หน้าเว็บ CLI และ HTTP API เห็นตัวเลขตรงกันเสมอ.',
	shotAltPrefix: 'ภาพหน้าจอแอป: ',
	groups: [
		{
			id: 'ledger',
			n: '01',
			title: 'บัญชี 2 เล่มในระบบเดียว',
			lead: 'แยกเล่มธุรกิจและเล่มส่วนตัวได้ ขณะที่ใช้หมวด รายงาน และผู้ช่วยชุดเดียวกัน.',
			points: [
				'บัญชีเงินสด ธนาคาร วอลเล็ท และบัตรเครดิต — ทั้งเล่มธุรกิจและเล่มส่วนตัว',
				'หมวดรายรับ–รายจ่าย โอนย้ายระหว่างบัญชี และยอดคงเหลือต่อบัญชี',
				'เก็บเงินเป็นจำนวนเต็มสตางค์ทั้งระบบ ไม่ใช้ทศนิยมลอยตัวคิดเงิน',
				'ผู้ติดต่อและโปรเจกต์ผูกกับลูกค้า — เห็นรายรับ รายจ่าย และกำไรของแต่ละโปรเจกต์'
			]
		},
		{
			id: 'documents',
			n: '02',
			title: 'เอกสารการค้าไทย 8 ชนิด',
			lead: 'ออกเอกสารจริง มีเลขที่รันต่อเนื่อง เปลี่ยนสถานะ แปลงต่อ รับชำระ และพิมพ์เป็น HTML A4.',
			points: [
				'ใบเสนอราคา (หลายงวด) · ใบแจ้งหนี้ · ใบวางบิล · ใบเสร็จรับเงิน',
				'ใบกำกับภาษี VAT 7% · สัญญา · ใบส่งมอบ · หนังสือรับรองหัก ณ ที่จ่าย',
				'เลขที่รัน PREFIX-YYYY-NNNN แยกปีตามวันที่เอกสาร — เลขที่ออกแล้วไม่นำกลับมาใช้',
				'เปลี่ยนสถานะตามลำดับที่กำหนด แปลงเอกสารตามคู่ที่อนุญาต และรับชำระบางส่วนหรือเต็มจำนวน',
				'ออกใบเสร็จรับเงินหรือใบกำกับภาษีอัตโนมัติเมื่อรับชำระ และผูกกลับไปยังใบแจ้งหนี้',
				'VAT 7% และ WHT คิดด้วยกฎปัดเศษระดับสตางค์ชุดเดียว พร้อมจำนวนเงินเป็นตัวอักษร',
				'พิมพ์เอกสาร HTML A4 และเก็บ snapshot ผู้ซื้อ/ผู้ขาย ณ ตอนออกเอกสาร'
			],
			shot: {
				src: '/shots/documents.webp',
				alt: 'หน้ารายการเอกสารของหลังบ้าน แสดงเอกสารตัวอย่างหลายชนิดพร้อมเลขที่รันและสถานะ',
				caption: 'รายการเอกสารในแอป v0.1.0 — ข้อมูลตัวอย่าง',
				url: '127.0.0.1:7440/#/documents'
			},
			shot2: {
				src: '/shots/document.webp',
				alt: 'หน้าเอกสารใบแจ้งหนี้ INV-2026-0001 ในแอป แสดงผู้ขาย ผู้ซื้อ รายการ และสถานะชำระบางส่วน',
				caption: 'รายละเอียดเอกสาร INV-2026-0001 — ข้อมูลตัวอย่าง',
				url: '127.0.0.1:7440/#/documents/2'
			}
		},
		{
			id: 'reports',
			n: '03',
			title: 'รายงานจากข้อมูลจริง',
			lead: 'รายงานทุกใบคำนวณจากรายการเงินและเอกสารชุดเดียวกับที่คุณบันทึก.',
			points: [
				'รายรับ–รายจ่ายรายเดือน 12 เดือน แยกเล่มธุรกิจและส่วนตัว',
				'ลูกหนี้ค้างชำระและเกินกำหนดจากใบแจ้งหนี้/ใบวางบิล',
				'สรุปภาษีมูลค่าเพิ่ม (VAT) ตามปี',
				'กำไรต่อโปรเจกต์ และภาพรวมรายรับ รายจ่าย ยอดค้างรับบนแดชบอร์ด'
			],
			shot: {
				src: '/shots/reports.webp',
				alt: 'หน้ารายงานของหลังบ้าน แสดงตารางสรุปรายรับรายจ่ายรายเดือนและยอดลูกหนี้ค้างชำระ',
				caption: 'หน้ารายงานในแอป v0.1.0 — ข้อมูลตัวอย่าง',
				url: '127.0.0.1:7440/#/reports'
			}
		},
		{
			id: 'notifications',
			n: '04',
			title: 'แจ้งเตือนและเตือนความจำ',
			lead: 'ตัวจัดตารางตรวจเงื่อนไขให้เองแม้ไม่ได้เปิดหน้าแชท แล้วแจ้งเข้าช่องทางที่คุณเลือก.',
			points: [
				'แจ้งเตือนในระบบ และหน้าต่างแจ้งเตือนของ Windows',
				'ช่องทาง Telegram, LINE และอีเมล (ตั้งค่าข้อมูลของช่องทางนั้นก่อนใช้)',
				'เตือนความจำพร้อมเวลา (reminders) และทำเครื่องหมายเสร็จได้',
				'ตัวจัดตารางใน bo serve ตรวจทุก 30 วินาที — กันแจ้งซ้ำด้วย dedupe key',
				'หน้าตั้งค่าทดสอบช่องทางแจ้งเตือนได้ และสำรองข้อมูลรายวันผ่านตัวจัดตารางเดียวกัน'
			]
		},
		{
			id: 'ai',
			n: '05',
			title: 'ผู้ช่วย AI ที่ทำงานบนข้อมูลจริง',
			lead: 'แชทกับ agent ที่เรียกเครื่องมืออ่าน/เขียนข้อมูลในหลังบ้านได้ โดยคนเลือกโหมด confirm หรือ auto.',
			points: [
				'โหมด confirm: เครื่องมือที่เขียนข้อมูลต้องผ่านการ์ดอนุมัติก่อน — โหมด auto: ลงเลยแล้วรายงานผล',
				'ผู้ให้บริการในเครื่อง: llama.cpp, Ollama, LM Studio — หรือ API ภายนอกแบบกำหนดเอง 3 รูปแบบ (openai-chat, openai-responses, anthropic-messages)',
				'คำตอบสตรีมผ่าน SSE และมีตัวเลือกต่อแชท: ผู้ให้บริการ/โมเดล ระดับการคิด และขนาด context',
				'ค้นเว็บและอ่านหน้าเว็บ (HTML/ข้อความ), เฝ้าดูประกาศ/กฎหมาย (watch)',
				'skills (มีมาให้ 5 สกิล + โฟลเดอร์ผู้ใช้), ความจำระยะยาว 4 ไฟล์, ask_user ถามกลับเป็นตัวเลือก, สร้างภาพ และค้นคว้าเอกสาร (RAG)'
			],
			shot: {
				src: '/shots/ai-providers.webp',
				alt: 'หน้าตั้งค่าผู้ให้บริการ AI ในหลังบ้าน แสดงรายการผู้ให้บริการในเครื่องและแบบกำหนดเอง',
				caption: 'หน้าตั้งค่าผู้ให้บริการ AI ในแอป v0.1.0',
				url: '127.0.0.1:7440/#/admin/ai/providers'
			}
		},
		{
			id: 'cli',
			n: '06',
			title: 'CLI bo และ HTTP API ในเครื่อง',
			lead: 'ทุกคำสั่งใช้กฎธุรกิจชุดเดียวกับหน้าเว็บและตัวจัดตาราง — เหมาะกับสคริปต์และผู้ช่วย AI.',
			points: [
				'ทุกคำสั่งรองรับ --json ได้ผลลัพธ์ JSON บรรทัดเดียวและ exit code ชัดเจน',
				'--db <path> หรือตัวแปร BO_DB ใช้ฐานข้อมูลทดลองหรือไฟล์สำรองได้',
				'HTTP API ที่ http://127.0.0.1:7440 — หน้าเว็บในแอปก็เรียก API ชุดนี้',
				'loopback ใช้ได้ทันที เครื่องอื่นใน LAN/tailnet ต้องมี token (Authorization: Bearer หรือ cookie)',
				'ใช้ secrets แบบปิด: คีย์แสดงเป็น *** เสมอ และส่ง *** กลับไปจะไม่เปลี่ยนค่า'
			],
			code: {
				label: 'ตัวอย่าง CLI',
				lines: [
					'bo init',
					'bo report summary --year 2026 --json',
					'bo --db demo.db doc list --kind quotation --json',
					'bo --db demo.db doc pay 2 --amount 53500 --account 1 --receipt --json'
				]
			}
		},
		{
			id: 'data',
			n: '07',
			title: 'ข้อมูล สำรอง และความปลอดภัย',
			lead: 'ข้อมูลอยู่ในเครื่องคุณ ตรวจย้อนหลังได้ และอัปเดตตัวเองจาก GitHub Releases.',
			points: [
				'SQLite ไฟล์เดียว (bo.db) เก็บทุกตาราง — ข้อมูลอยู่ในเครื่อง ไม่มีเซิร์ฟเวอร์กลาง',
				'สำรองรายวันอัตโนมัติ 14 ไฟล์ล่าสุด และสั่งสำรองเองด้วย bo backup',
				'audit log ทุกการแก้ข้อมูลหลัก และ soft delete ที่กู้คืนได้',
				'secret แสดงเป็น *** เสมอ — ค่าจริงเก็บใน vault และฐานข้อมูลเก็บเฉพาะค่า token',
				'โทเคนสำหรับเครื่องอื่นเก็บเฉพาะ sha256 — bo auth reset แสดง token ครั้งเดียว',
				'อัปเดตในแอปหน้า «เกี่ยวกับโปรแกรม»: ตรวจ GitHub Releases ดาวน์โหลด ตรวจ SHA-256 แล้วรีสตาร์ทให้'
			],
			shot: {
				src: '/shots/about.webp',
				alt: 'หน้าเกี่ยวกับโปรแกรมของหลังบ้าน แสดงรุ่น v0.1.0 ข้อมูลไฟล์โปรแกรมและปุ่มตรวจอัปเดต',
				caption: 'หน้า «เกี่ยวกับโปรแกรม» ในแอป v0.1.0',
				url: '127.0.0.1:7440/#/admin/about'
			}
		}
	] satisfies FeatureGroup[],
	notDone: {
		eyebrow: 'ยังไม่ทำในรุ่น 0.1.0',
		title: 'สิ่งที่ยังไม่ทำ — บอกตรง ๆ ก่อนคุณคาดหวัง',
		lead: 'หลังบ้านรุ่น 0.1.0 ทำงานส่วนหลักครบ แต่บางอย่างยังเป็นเป้าหมายถัดไปและไม่ได้เปิดเป็นฟีเจอร์.',
		items: [
			{ title: 'OCR tool', text: 'ยังไม่มีเครื่องมือ OCR ให้ agent เรียก — มีเพียงหน้าตั้งค่าของ OCR' },
			{
				title: 'กรองข้อมูลอ่อนไหว (redaction)',
				text: 'ยังไม่มีขั้นตอนกรองข้อมูลอ่อนไหวก่อนออกจากเครื่อง เป็นเป้าหมายถัดไป'
			},
			{
				title: 'ให้ agent ทำงานตามเวลา',
				text: 'ยังไม่มี scheduled agent trigger — ตัวจัดตารางมีไว้สำหรับแจ้งเตือนและสำรองข้อมูล'
			},
			{
				title: 'อ่าน PDF และหน้าเว็บที่ต้องรัน JavaScript',
				text: 'web_fetch อ่านได้เฉพาะ HTML และข้อความ'
			},
			{
				title: 'journal และ session review',
				text: 'ยังไม่มี journal/daily notes, session review/consolidate และ undo card'
			}
		],
		next: 'เป้าหมายถัดไป: AI assistant ที่รับเอกสารเข้า → OCR → กรองข้อมูลอ่อนไหว → ลงบัญชี/ออกเอกสารต่อ โดยคนยังตรวจและอนุมัติทุกขั้น',
		scope: 'หลังบ้านเป็นระบบหลังบ้านส่วนตัว ไม่ใช่ ERP เต็มรูป — งบการเงินเต็มรูปแบบยังไม่อยู่ในขอบเขต'
	}
};

// ---------------------------------------------------------------- download

export interface DownloadAsset {
	name: string;
	platform: string;
	note: string;
	kind: 'windows' | 'linux' | 'sums';
	primary?: boolean;
}

export function setupFileName(version: string): string {
	return `BackofficeSetup-${version}.exe`;
}

export function downloadAssets(version: string): DownloadAsset[] {
	return [
		{
			name: setupFileName(version),
			platform: 'Windows 10/11 · ติดตั้ง',
			note: 'ตัวติดตั้งเฉพาะผู้ใช้ ไม่ต้องสิทธิ์ admin',
			kind: 'windows',
			primary: true
		},
		{
			name: `backoffice-${version}-windows-amd64.zip`,
			platform: 'Windows · portable (amd64)',
			note: 'แตกแล้วรัน bo.exe serve --open',
			kind: 'windows'
		},
		{
			name: `backoffice-${version}-windows-arm64.zip`,
			platform: 'Windows · portable (arm64)',
			note: 'สำหรับเครื่อง Windows on ARM',
			kind: 'windows'
		},
		{
			name: `backoffice-${version}-linux-amd64.tar.gz`,
			platform: 'Linux · beta (amd64)',
			note: 'แตกแล้วรัน sh install.sh',
			kind: 'linux'
		},
		{
			name: `backoffice-${version}-linux-arm64.tar.gz`,
			platform: 'Linux · beta (arm64)',
			note: 'แตกแล้วรัน sh install.sh',
			kind: 'linux'
		},
		{
			name: 'SHA256SUMS.txt',
			platform: 'ทุกแพลตฟอร์ม',
			note: 'ค่า SHA-256 ของทุกไฟล์ในรุ่น',
			kind: 'sums'
		}
	];
}

export function installSteps(version: string) {
	return [
		{
			id: 'windows-setup',
			label: 'Windows · Setup',
			title: 'ตัวติดตั้ง (แนะนำ)',
			steps: [
				`ดาวน์โหลด ${setupFileName(version)} แล้วเปิดไฟล์`,
				'ติดตั้งเฉพาะผู้ใช้ ไม่ต้องสิทธิ์ admin — ลงที่ %LOCALAPPDATA%\\Programs\\Backoffice และสร้างทางลัด «หลังบ้าน» ใน Start Menu และเดสก์ท็อป',
				'เปิด «หลังบ้าน» — โปรแกรมรัน bo serve --open และเปิด http://127.0.0.1:7440 ให้ในเบราว์เซอร์'
			]
		},
		{
			id: 'windows-portable',
			label: 'Windows · portable',
			title: 'ไฟล์ zip ไม่ติดตั้ง',
			steps: [
				`แตก backoffice-${version}-windows-amd64.zip (หรือ arm64) ไว้ในโฟลเดอร์ที่ต้องการ`,
				'เปิด terminal ในโฟลเดอร์นั้น แล้วรัน bo.exe serve --open',
				'ข้อมูลยังเก็บที่ %APPDATA%\\backoffice แยกจากตัวโปรแกรม'
			]
		},
		{
			id: 'linux',
			label: 'Linux · beta',
			title: 'ติดตั้งผ่าน sh install.sh',
			steps: [
				`แตก backoffice-${version}-linux-amd64.tar.gz (หรือ arm64)`,
				'รัน sh install.sh — คัด bo ไปที่ ~/.local/bin และเพิ่มเมนู «หลังบ้าน»',
				'เปิดจากเมนูหรือรัน bo serve --open'
			]
		}
	];
}

export const download = {
	eyebrow: 'ดาวน์โหลด',
	title: 'ดาวน์โหลดหลังบ้าน',
	lead: 'รุ่นล่าสุดสำหรับ Windows และ Linux — ไฟล์เดียว ไม่ต้องติดตั้ง runtime อื่น',
	versionPrefix: 'รุ่นล่าสุด',
	primaryLabel: 'ดาวน์โหลดสำหรับ Windows',
	primaryNote: 'ตัวติดตั้งเฉพาะผู้ใช้ ไม่ต้องสิทธิ์ admin',
	primaryHint: 'ไฟล์ Setup สำหรับ Windows 10/11',
	releasesLabel: 'ดูทุกรุ่นและบันทึกการเปลี่ยนแปลงบน Releases',
	assetsTitle: 'ไฟล์ทั้งหมดในรุ่นนี้',
	assetsNote: 'ทุกไฟล์ดาวน์โหลดจาก GitHub Releases รุ่นล่าสุด — ตรวจ SHA-256 กับ SHA256SUMS.txt ได้',
	tableHead: ['ไฟล์', 'สำหรับ', 'หมายเหตุ'],
	primaryBadge: 'แนะนำ',
	verifyTitle: 'ตรวจไฟล์ก่อนติดตั้ง',
	verify: (version: string) => [
		{
			label: 'Windows (PowerShell)',
			code: `Get-FileHash .\\${setupFileName(version)} -Algorithm SHA256`
		},
		{ label: 'Linux', code: 'sha256sum -c SHA256SUMS.txt' }
	],
	stepsTitle: 'ติดตั้งใน 3 ขั้น',
	stepsNote: 'เลือกวิธีที่เหมาะกับเครื่องคุณ — ข้อมูลอยู่ที่เดียวกันทุกวิธี',
	requirementsTitle: 'ความต้องการของระบบ',
	requirements: [
		'Windows 10/11 — amd64 หรือ arm64',
		'Linux — amd64 หรือ arm64 (beta)',
		'ไม่ต้องติดตั้ง Go, Node หรือ runtime อื่น',
		'ไม่ต้องใช้สิทธิ์ผู้ดูแลระบบ',
		'ใช้งานในเครื่องได้โดยไม่ต้องต่ออินเทอร์เน็ต (ยกเว้นผู้ให้บริการ AI ภายนอก การค้นเว็บ และการตรวจอัปเดต)'
	],
	dataTitle: 'ข้อมูลเก็บที่ไหน',
	dataPoints: [
		'Windows: %APPDATA%\\backoffice — ฐานข้อมูล bo.db, โฟลเดอร์ backups, vault.json',
		'Linux: ~/.config/backoffice',
		'สำรองรายวันอัตโนมัติเก็บ 14 ไฟล์ล่าสุดใน backups/ — ถอนโปรแกรมไม่ลบข้อมูลเหล่านี้'
	],
	uninstallTitle: 'ถอนการติดตั้ง',
	uninstall: [
		'Windows (Setup): Settings → Apps → หลังบ้าน → ถอน — ลบทางลัด PATH และโฟลเดอร์โปรแกรม',
		'Windows (portable): ลบโฟลเดอร์ที่แตกไว้',
		'Linux: ลบ ~/.local/bin/bo ไฟล์เมนู และไอคอน',
		'ข้อมูลใน %APPDATA%\\backoffice (หรือ ~/.config/backoffice) อยู่ต่อ — ลบเองเมื่อไม่ต้องการแล้ว'
	],
	updateTitle: 'อัปเดตในโปรแกรม',
	updateText:
		'เปิดหน้า «เกี่ยวกับโปรแกรม» ในแอป (เมนูหลังบ้าน หรือ #/admin/about) แล้วกด «ตรวจอัปเดต» — โปรแกรมตรวจ GitHub Releases ดาวน์โหลดไฟล์ใหม่ ตรวจ SHA-256 และรีสตาร์ทเป็นรุ่นใหม่ให้เอง',
	updateLink: { label: 'อ่านวิธีติดตั้งและอัปเดตทั้งหมด', href: '/docs/install/' } satisfies LinkText,
	licenseNote:
		'ใช้ฟรีสำหรับงานส่วนตัวและงานเชิงพาณิชย์ — ห้ามคัดลอก แก้ไข ดัดแปลง แจกจ่าย ขายต่อ หรือเปลี่ยนชื่อ. ดูรายละเอียดที่สัญญาอนุญาต',
	licenseLink: { label: 'สัญญาอนุญาต (LICENSE)', href: licenseUrl, external: true } satisfies LinkText
};

// ---------------------------------------------------------------- docs

export interface DocCard {
	href: string;
	n: string;
	title: string;
	text: string;
	meta: string;
}

export interface CommandRow {
	command: string;
	text: string;
}

export interface CommandGroup {
	title: string;
	rows: CommandRow[];
}

export interface ExampleBlock {
	title: string;
	code: string[];
}

export interface DocSection {
	id: string;
	heading: string;
	paragraphs?: string[];
	bullets?: string[];
	code?: { label: string; lines: string[] };
	note?: string;
}

export const docsIndex = {
	eyebrow: 'เอกสาร',
	title: 'คู่มือหลังบ้าน (backoffice)',
	lead: 'สี่หน้าสำหรับติดตั้ง ใช้งานผ่าน CLI ดูแลข้อมูล และตอบคำถามที่พบบ่อย — เขียนจากพฤติกรรมจริงของรุ่น 0.1.0',
	readLabel: 'อ่าน',
	cards: [
		{
			href: '/docs/install/',
			n: '01',
			title: 'ติดตั้งและอัปเดต',
			text: 'Windows Setup, Windows portable, Linux (beta), ที่เก็บข้อมูล การอัปเดตในโปรแกรม และการถอน',
			meta: '4 นาที'
		},
		{
			href: '/docs/cli/',
			n: '02',
			title: 'คำสั่ง bo (CLI)',
			text: 'ตารางคำสั่งทั้งหมดแบบย่อ ตัวอย่าง --json และ --db และ HTTP API ในเครื่อง',
			meta: '6 นาที'
		},
		{
			href: '/docs/data/',
			n: '03',
			title: 'ข้อมูล สำรอง และความปลอดภัย',
			text: 'ฐานข้อมูลไฟล์เดียว สำรองรายวัน 14 ชุด audit soft delete token และการใช้ผ่าน tailnet',
			meta: '4 นาที'
		},
		{
			href: '/docs/faq/',
			n: '04',
			title: 'คำถามที่พบบ่อย',
			text: 'หลังบ้านคืออะไร ใช้ฟรีไหม ข้อมูลอยู่ที่ไหน ต้องตั้งค่าอะไร และยังไม่ทำอะไรในรุ่น 0.1.0',
			meta: '5 นาที'
		}
	] satisfies DocCard[],
	quickLinksTitle: 'ลัดไปยังหัวข้อ',
	quickLinks: [
		{ href: '/docs/install/#windows-setup', label: 'ติดตั้งบน Windows' },
		{ href: '/docs/install/#linux', label: 'ติดตั้งบน Linux' },
		{ href: '/docs/cli/#commands', label: 'ตารางคำสั่ง bo' },
		{ href: '/docs/data/#backup', label: 'สำรองข้อมูล' },
		{ href: '/docs/data/#privacy', label: 'ความเป็นส่วนตัว' }
	] satisfies NavItem[]
};

export const docsNav = {
	aria: 'เอกสารทั้งหมด',
	title: 'เอกสาร',
	items: [
		{ href: '/docs/', label: 'ภาพรวมเอกสาร' },
		{ href: '/docs/install/', label: 'ติดตั้งและอัปเดต' },
		{ href: '/docs/cli/', label: 'คำสั่ง bo' },
		{ href: '/docs/data/', label: 'ข้อมูลและสำรอง' },
		{ href: '/docs/faq/', label: 'คำถามที่พบบ่อย' }
	] satisfies NavItem[],
	backLabel: '← กลับหน้าเอกสารทั้งหมด'
};

export const docsInstall = {
	eyebrow: 'เอกสาร · ติดตั้ง',
	title: 'ติดตั้ง อัปเดต และถอนหลังบ้าน',
	lead: 'เลือก Setup สำหรับ Windows หรือไฟล์ portable / Linux — ข้อมูลทุกวิธีเก็บอยู่ที่เดียวกัน. รุ่นล่าสุดคือรุ่นที่หน้าดาวน์โหลดและ GitHub Releases ชี้อยู่',
	metaPrefix: 'รุ่นล่าสุด',
	relatedTitle: 'หน้าต่อไป',
	related: [
		{ href: '/docs/cli/', label: 'คำสั่ง bo (CLI)' },
		{ href: '/docs/data/', label: 'ข้อมูล สำรอง และความปลอดภัย' },
		{ href: '/download/', label: 'หน้าดาวน์โหลด' }
	] satisfies NavItem[],
	openLabel: 'เปิดแอปที่ http://127.0.0.1:7440',
	tipTitle: 'เปิดครั้งแรก',
	tips: [
		'หน้าเว็บถูกเสิร์ฟจากโปรแกรมเองที่ http://127.0.0.1:7440 — ไม่ต้องตั้งเว็บเซิร์ฟเวอร์',
		'ค่าเริ่มต้นฟังที่ 127.0.0.1 เท่านั้น: เปลี่ยน host/port ได้ด้วย bo serve --host --port',
		'ถ้าเปิดอยู่แล้วที่พอร์ตเดิม bo serve --open จะเปิดหน้าเดิมให้โดยไม่ฟ้องพอร์ตซ้ำ'
	],
	headings: {
		steps: 'วิธีติดตั้ง',
		requirements: 'ความต้องการของระบบ',
		data: 'ข้อมูลเก็บที่ไหน',
		update: 'อัปเดตในโปรแกรม',
		uninstall: 'ถอนการติดตั้ง',
		verify: 'ตรวจไฟล์ก่อนติดตั้ง'
	}
};

export const docsCli = {
	eyebrow: 'เอกสาร · CLI',
	title: 'คำสั่ง bo (CLI) และ HTTP API',
	lead: 'คู่มือย่อจาก AGENTS.md — ทุกคำสั่งรองรับ --json และใช้กฎธุรกิจชุดเดียวกับหน้าเว็บและ HTTP API',
	rulesTitle: 'กติกาสำคัญ',
	rules: [
		'ใส่ --json ทุกครั้งที่เรียกจากโปรแกรม: ได้ JSON บรรทัดเดียวบน stdout; ถ้าผิดพลาดได้ {"error":"…"} และ exit code 1',
		'--db <path> หรือตัวแปร BO_DB เมื่อไม่ใช้ฐานข้อมูลหลัก %APPDATA%\\backoffice\\bo.db — วางไว้ตรงไหนของคำสั่งก็ได้',
		'จำนวนเงินเป็นบาททศนิยม 2 ตำแหน่ง (เก็บจริงเป็นสตางค์) — วันที่ YYYY-MM-DD (ค.ศ.) · เวลา reminder YYYY-MM-DD HH:MM',
		'อย่าเดา id — เรียก list หรือ get ก่อน; entry add และ doc pay รับชื่อที่ตรงทุกตัวอักษรได้ แต่ flag ของ entry list/doc list รับเฉพาะ id ตัวเลข',
		'secret แสดงเป็น *** เสมอ และส่ง *** กลับไปจะไม่เปลี่ยนค่า; ค่าที่เป็นข้อมูลส่วนตัวเก็บเป็น token {{secret:<key>}} ใน vault',
		'bo help และ bo version พิมพ์ข้อความธรรมดา (ไม่เป็น JSON แม้ใส่ --json)'
	],
	groupsTitle: 'ตารางคำสั่งแบบย่อ',
	groups: [
		{
			title: 'เริ่มต้นและข้อมูลหลัก',
			rows: [
				{ command: 'init', text: 'สร้าง/ตรวจฐานข้อมูล (migration + seed)' },
				{ command: 'serve [--host 127.0.0.1] [--port 7440] [--open]', text: 'เปิดเซิร์ฟเวอร์ + หน้าเว็บ' },
				{ command: 'auth reset', text: 'สร้าง token ใหม่ แสดงครั้งเดียว เก็บเฉพาะ sha256' },
				{ command: 'backup', text: 'สำรองข้อมูลทันทีเป็นไฟล์ bo-YYYYMMDD-HHMMSS.db' },
				{ command: 'audit [--limit n]', text: 'ดู audit log (ค่าเริ่มต้น 50)' },
				{ command: 'contact list | add | get | update | delete', text: 'ผู้ติดต่อ/ลูกค้า' },
				{ command: 'project list | add | get | update | delete', text: 'โปรเจกต์ ผูกผู้ติดต่อ งบประมาณ และกำหนดส่ง' },
				{ command: 'account list | add', text: 'บัญชีเงิน (ธุรกิจ/ส่วนตัว: bank, cash, wallet, credit)' },
				{ command: 'category list | add', text: 'หมวดรายรับ–รายจ่าย' },
				{ command: 'version · help', text: 'แสดงรุ่น / วิธีใช้' }
			] satisfies CommandRow[]
		},
		{
			title: 'รายการเงินและเอกสารการค้า',
			rows: [
				{
					command: 'entry list | add | delete',
					text: 'รายการ ledger (income, expense, transfer) — ไม่มี update ใน CLI'
				},
				{
					command: 'doc list | get | new | update | status | convert | pay | delete',
					text: 'เอกสารการค้า 8 ชนิด: สร้าง แก้สถานะ แปลง รับชำระ และลบ'
				},
				{ command: 'pay delete <payment-id>', text: 'ลบการรับชำระ ย้อน entry และ void ใบเสร็จที่ผูก' }
			] satisfies CommandRow[]
		},
		{
			title: 'รายงาน แจ้งเตือน และตั้งค่า',
			rows: [
				{
					command: 'report summary | receivables | vat | projects | dashboard',
					text: 'รายงานรายรับ–รายจ่าย ลูกหนี้ VAT กำไรต่อโปรเจกต์ และแดชบอร์ด'
				},
				{ command: 'reminder list | add | done | delete', text: 'เตือนความจำ (--at "YYYY-MM-DD HH:MM")' },
				{ command: 'notify list | read-all | test | run', text: 'แจ้งเตือนในระบบและทดสอบช่องทาง' },
				{ command: 'settings get | set', text: 'ตั้งค่าระบบ (secret แสดงเป็น ***)' },
				{ command: 'vault status | list | init | set | rm', text: 'กล่องรหัสส่วนตัว vault.json' },
				{
					command: 'rag status | models | collections | index | search | open | rerank | settings | clear-all',
					text: 'ค้นคว้าเอกสาร (RAG) — ดู bo rag help'
				}
			] satisfies CommandRow[]
		}
	] satisfies CommandGroup[],
	tableHead: ['คำสั่ง', 'ทำอะไร'],
	examplesTitle: 'ตัวอย่าง',
	examples: [
		{
			title: 'สร้างฐานข้อมูลและอ่านรายงานเป็น JSON',
			code: ['bo init', 'bo report summary --year 2026 --json']
		},
		{
			title: 'ใช้ฐานข้อมูลแยกสำหรับทดลองหรือสำรอง',
			code: ['bo --db demo.db init', 'bo --db demo.db entry list --month 2026-12 --json']
		},
		{
			title: 'ออกเอกสาร แปลงเป็นใบแจ้งหนี้ และรับชำระ',
			code: [
				'bo doc new --file q.json',
				'bo doc convert 1 --to invoice',
				'bo doc pay 2 --amount 53500 --account 1 --receipt --json'
			]
		}
	] satisfies ExampleBlock[],
	httpTitle: 'HTTP API ในเครื่อง',
	httpLead:
		'เปิดด้วย bo serve ที่ http://127.0.0.1:7440 — หน้าเว็บในแอปและผู้ช่วย AI เรียก API ชุดนี้. loopback ใช้ได้ทันที; เครื่องอื่นต้องส่ง Authorization: Bearer <token> หรือ cookie bo_session',
	httpGroups: [
		{ name: 'สุขภาพและ auth', routes: 'GET /api/health · GET /api/auth/status · POST /api/auth/login · POST /api/auth/logout' },
		{ name: 'ภาพรวมและตั้งค่า', routes: 'GET /api/meta · GET /api/dashboard?month=YYYY-MM · GET/PUT /api/settings' },
		{ name: 'ข้อมูลหลัก', routes: 'contacts · projects · accounts · categories · entries (GET/POST/PUT/DELETE)' },
		{ name: 'เอกสารและรับชำระ', routes: 'GET/POST /api/documents · GET/PUT/DELETE /api/documents/{id} · POST …/status · POST …/convert · POST …/pay · GET …/print · DELETE /api/payments/{id}' },
		{ name: 'รายงาน', routes: 'GET /api/reports/summary · /receivables · /vat · /projects' },
		{ name: 'แจ้งเตือนและข้อมูล', routes: 'reminders · notifications · POST /api/backup · GET /api/audit · GET /api/about · GET /api/update/check' },
		{ name: 'ผู้ช่วย AI', routes: 'agent sessions · approvals · questions · ai/providers · ai/config · ai/tools · ai/skills · ai/memory · ai/watch · ai/images · ai/rag' }
	],
	httpNote: 'ทุก route อยู่ใต้ auth เดียวกัน (ยกเว้น /api/health และ /api/auth/*) และ request ที่ไม่ใช่ GET/HEAD/OPTIONS ที่มี Origin อื่นจะถูกปฏิเสธ 403',
	moreTitle: 'อ่านต่อ',
	more: [
		{ href: '/docs/install/', label: 'ติดตั้งและอัปเดต' },
		{ href: '/docs/data/', label: 'ข้อมูล สำรอง และความปลอดภัย' },
		{ href: '/docs/faq/', label: 'คำถามที่พบบ่อย' }
	] satisfies NavItem[]
};

export const docsData = {
	eyebrow: 'เอกสาร · ข้อมูล',
	title: 'ข้อมูล สำรอง และความปลอดภัย',
	lead: 'ข้อมูลอยู่บนเครื่องคุณ — ฐานข้อมูลไฟล์เดียว สำรองรายวัน ตรวจย้อนหลังได้ และเปิดให้เครื่องอื่นใช้ผ่าน token.',
	sections: [
		{
			id: 'storage',
			heading: 'ฐานข้อมูลไฟล์เดียว — bo.db',
			paragraphs: [
				'ข้อมูลทุกตารางอยู่ในไฟล์ SQLite เดียว โหมด WAL — ไม่มีเซิร์ฟเวอร์ฐานข้อมูลแยกให้ดูแล. เงินเก็บเป็นจำนวนเต็มสตางค์ทั้งระบบ และ VAT/WHT ใช้กฎปัดเศษชุดเดียว.'
			],
			bullets: [
				'Windows: %APPDATA%\\backoffice\\bo.db · Linux: ~/.config/backoffice/bo.db',
				'เปลี่ยนไฟล์ได้ด้วย --db <path> หรือตัวแปร BO_DB — เหมาะกับฐานข้อมูลทดลองหรือเปิดไฟล์สำรอง',
				'เปิดครั้งแรกตรวจ schema และ migration ให้เอง; ฐานข้อมูลเก่าที่ไม่มีตาราง schema_migrations จะถูกย้ายเป็น <ชื่อไฟล์>.legacy-<timestamp> อัตโนมัติ',
				'ก่อน apply migration บนฐานข้อมูลที่มีตารางอยู่ จะมีสำเนา pre-migrate-*.db ใน backups/ ก่อน'
			]
		},
		{
			id: 'backup',
			heading: 'สำรองรายวัน 14 ไฟล์ และสำรองเองได้ทุกเมื่อ',
			paragraphs: [
				'ตัวจัดตารางใน bo serve สำรองข้อมูลวันละ 1 ไฟล์เป็น backups/daily-YYYY-MM-DD.db และเก็บ 14 ไฟล์ล่าสุด.',
				'สั่งสำรองทันทีด้วย bo backup → backups/bo-YYYYMMDD-HHMMSS.db ข้างไฟล์ฐานข้อมูล.'
			],
			code: {
				label: 'สำรอง และเปิดไฟล์สำรองอ่านรายงาน',
				lines: [
					'bo backup',
					'bo --db backups\\bo-20261217-235900.db report summary --year 2026 --json'
				]
			},
			note: 'ไฟล์สำรองเป็น SQLite ปกติ เปิดด้วย --db ได้โดยตรง — ควรเก็บสำเนาออกจากเครื่องเป็นระยะ'
		},
		{
			id: 'audit',
			heading: 'Audit log และ soft delete',
			paragraphs: [
				'ทุกการเขียนข้อมูลหลักลง audit log อัตโนมัติ ตรวจย้อนหลังได้ทุกครั้ง — และการลบเป็นแบบกู้คืนได้.'
			],
			bullets: [
				'ลง audit: contact, project, account, category, entry, document, payment, settings และ reminder.create',
				'ดูย้อนหลัง: bo audit --limit 20 --json',
				'ลบ payment จะย้อน entry ที่ผูก, void ใบเสร็จที่ผูก และคำนวณ paid_amount/status ใหม่',
				'เอกสารที่ออกแล้วลบไม่ได้ — ใช้การยกเลิก (void) แทน'
			]
		},
		{
			id: 'auth',
			heading: 'เข้าจากมือถือหรือเครื่องอื่น — token และ tailnet',
			paragraphs: [
				'loopback (127.0.0.1 / localhost / ::1) ใช้ได้ทันทีไม่ต้อง login.',
				'เมื่อเปิด host อื่น เช่น bo serve --host 0.0.0.0 ต้องรัน bo auth reset ก่อน — ถ้าไม่มี token โปรแกรมจะไม่ยอมเริ่ม. token แสดงครั้งเดียวและฐานข้อมูลเก็บเฉพาะ sha256 ใน auth.token_hash.'
			],
			bullets: [
				'ส่ง Authorization: Bearer <token> หรือ login ผ่าน POST /api/auth/login → cookie bo_session',
				'request ที่ไม่ใช่ GET/HEAD/OPTIONS และมี Origin อื่นจะถูกปฏิเสธ 403',
				'ใช้ผ่าน LAN/tailnet ได้: เปิด host ตามที่ต้องการแล้วเข้าจากเบราว์เซอร์มือถือด้วย token'
			],
			code: { label: 'เปิดให้เครื่องอื่นใน tailnet ใช้', lines: ['bo auth reset', 'bo serve --host 0.0.0.0'] },
			note: 'เก็บ token ไว้ให้ดี — แสดงครั้งเดียว ถ้าทำหายให้รัน bo auth reset ใหม่ (token เดิมใช้ไม่ได้)'
		},
		{
			id: 'secrets',
			heading: 'ความลับและ vault',
			paragraphs: [
				'secret แสดงเป็น *** เสมอ ทั้ง bo settings get และ GET /api/settings และส่ง "***" กลับไปตั้งค่าจะไม่เปลี่ยนค่า.'
			],
			bullets: [
				'secret: smtp.pass, telegram.bot_token, line.channel_token, web.search_api_key, ocr.api_key, auth.token_hash',
				'ส่ง "***" กลับไปตั้งค่า = ไม่เปลี่ยนค่า (CLI ได้ {"unchanged":true}, API ข้าม key นั้น)',
				'ค่าที่เป็นข้อมูลส่วนตัว (company.*, smtp.user/from/to, telegram.chat_id, line.user_id) เก็บเป็น token {{secret:<key>}} และค่าจริงอยู่ใน vault.json ข้างฐานข้อมูล',
				'ตั้งค่าด้วย bo vault set <key> — CLI ไม่ถอด token และไม่พิมพ์ค่าจริง'
			]
		},
		{
			id: 'privacy',
			heading: 'ความเป็นส่วนตัว',
			paragraphs: [
				'เว็บไซต์นี้เป็นหน้าสาธารณะแบบ static ไม่มี analytics, cookie, ฟอร์มสมัคร หรือ backend รับข้อมูล — และตัวหลังบ้านทำงานในเครื่องคุณ.'
			],
			bullets: [
				'หลังบ้านเก็บข้อมูลในไฟล์เดียวบนเครื่อง ไม่มีเซิร์ฟเวอร์กลาง',
				'ข้อมูลจะออกจากเครื่องเมื่อคุณตั้งผู้ให้บริการ AI ภายนอก หรือใช้การค้นเว็บ/ตรวจอัปเดต — ถ้าใช้ผู้ให้บริการในเครื่อง (llama.cpp, Ollama, LM Studio) ไม่ต้องส่งออก',
				'ความลับในหน้าตั้งค่าถูกปิดเป็น *** และ API ไม่ส่งคีย์จริงกลับ'
			]
		}
	] satisfies DocSection[],
	backLabel: '← กลับหน้าเอกสารทั้งหมด',
	relatedTitle: 'อ่านต่อ',
	related: [
		{ href: '/docs/install/', label: 'ติดตั้งและอัปเดต' },
		{ href: '/docs/cli/', label: 'คำสั่ง bo (CLI)' },
		{ href: '/docs/faq/', label: 'คำถามที่พบบ่อย' }
	] satisfies NavItem[]
};

export interface FaqItem {
	id: string;
	q: string;
	paragraphs?: string[];
	bullets?: string[];
}

export const docsFaq = {
	eyebrow: 'เอกสาร · คำถามที่พบบ่อย',
	title: 'คำถามที่พบบ่อย',
	lead: 'คำตอบสั้น ๆ เรื่องหลังบ้านคืออะไร ใช้ฟรีไหม ข้อมูลอยู่ที่ไหน ต้องตั้งค่าอะไร และรุ่น 0.1.0 ยังไม่ทำอะไร',
	items: [
		{
			id: 'what',
			q: 'หลังบ้าน (backoffice) คืออะไร?',
			paragraphs: [
				'ระบบหลังบ้านที่อยู่บนเครื่องคุณ — รวมบัญชี 2 เล่ม (ธุรกิจ/ส่วนตัว) เอกสารการค้าไทย 8 ชนิด รายงาน แจ้งเตือน และผู้ช่วย AI ไว้ในที่เดียว.',
				'ทั้งคนและ AI ทำงานบนข้อมูลชุดเดียวกัน ผ่านหน้าเว็บ CLI bo ... --json และ HTTP API ในเครื่อง.'
			]
		},
		{
			id: 'who',
			q: 'เหมาะกับใคร?',
			paragraphs: [
				'สำหรับเจ้าของธุรกิจขนาดเล็ก ฟรีแลนซ์ และคนที่อยากเก็บงานหลังบ้านไว้ในเครื่องเอง — ใช้งานส่วนตัว ไม่ใช่ ERP เต็มรูป (เช่น ยังไม่มีงบการเงินเต็มรูปแบบ).'
			]
		},
		{
			id: 'license',
			q: 'ใช้ฟรีไหม สัญญาอนุญาตว่าอย่างไร?',
			paragraphs: ['ใช้ฟรีสำหรับงานส่วนตัวและงานเชิงพาณิชย์ — ติดตั้งและใช้ได้กี่เครื่องก็ได้ตามสัญญาอนุญาต.'],
			bullets: [
				'ห้ามคัดลอก แก้ไข ดัดแปลง แจกจ่าย ขายต่อ เปลี่ยนชื่อ หรือรีแบรนด์ และห้ามอ้างว่าเป็นผู้เขียน',
				'ข้อมูลที่คุณกรอกและเอกสารที่โปรแกรมออกเป็นของคุณ',
				'อ่านฉบับเต็มได้ที่ LICENSE ในรีโป GitHub — ลิงก์อยู่ในส่วนท้ายทุกหน้า'
			]
		},
		{
			id: 'source',
			q: 'เป็นโอเพนซอร์สไหม ซอร์สโค้ดอยู่ที่ไหน?',
			paragraphs: [
				'ไม่ใช่ — ซอร์สโค้ดไม่เปิดเผย โปรแกรมส่งเป็นไฟล์ binary เท่านั้น.',
				'รีโปสาธารณะ Mikedev115/backoffice เก็บ README สัญญาอนุญาต และไฟล์ Release — ไม่มีซอร์สให้ build หรือแก้ไข.'
			]
		},
		{
			id: 'data',
			q: 'ข้อมูลของฉันอยู่ที่ไหน ปลอดภัยไหม?',
			paragraphs: [
				'อยู่ในเครื่องคุณเป็นฐานข้อมูล SQLite ไฟล์เดียว: Windows %APPDATA%\\backoffice\\bo.db · Linux ~/.config/backoffice/bo.db — ไม่มีเซิร์ฟเวอร์กลาง.'
			],
			bullets: [
				'สำรองรายวันอัตโนมัติ 14 ไฟล์ล่าสุดใน backups/ และสั่งสำรองเองได้ด้วย bo backup',
				'ทุกการแก้ข้อมูลหลักลง audit log และลบแบบกู้คืนได้ (soft delete)',
				'secret แสดงเป็น *** เสมอ; token ของเครื่องอื่นเก็บเฉพาะ sha256; ค่าข้อมูลส่วนตัวอยู่ใน vault.json'
			]
		},
		{
			id: 'offline',
			q: 'ต้องต่ออินเทอร์เน็ตไหม?',
			paragraphs: [
				'ใช้งานหลักในเครื่องได้โดยไม่ต้องต่ออินเทอร์เน็ต.',
				'ต้องใช้อินเทอร์เน็ตเมื่อดาวน์โหลดหรืออัปเดต, ใช้ผู้ให้บริการ AI ภายนอก, ค้นเว็บ/อ่านหน้าเว็บ หรือเฝ้าดูประกาศ.'
			]
		},
		{
			id: 'ai',
			q: 'ผู้ช่วย AI ต้องตั้งค่าอะไร?',
			paragraphs: [
				'ต้องมีผู้ให้บริการและโมเดลก่อน: เพิ่มที่หน้า AI → ผู้ให้บริการ (มี preset ในเครื่อง llama.cpp, Ollama, LM Studio) หรือเพิ่มแบบกำหนดเอง แล้วเลือกโมเดลที่หน้า AI → โมเดล.',
				'ยังไม่ตั้งผู้ให้บริการจะยังส่งข้อความแชทไม่ได้ (API ตอบ 409 ไม่มีโมเดลให้ใช้). โหมด confirm (ค่าเริ่มต้น) ขออนุมัติก่อนเขียนข้อมูล; โหมด auto ทำงานต่อเลย — เลือกได้ที่ช่องแชท.'
			]
		},
		{
			id: 'mobile',
			q: 'ใช้จากมือถือหรือเครื่องอื่นในบ้านได้ไหม?',
			paragraphs: [
				'ได้ผ่าน LAN หรือ tailnet: รัน bo serve --host 0.0.0.0 หลังตั้ง token ด้วย bo auth reset — token แสดงครั้งเดียว.',
				'ถ้าอยู่เครื่องเดียวกัน (loopback) ใช้ได้ทันทีไม่ต้อง login.'
			]
		},
		{
			id: 'not-done',
			q: 'รุ่น 0.1.0 ยังไม่ทำอะไร?',
			paragraphs: ['บางอย่างยังเป็นเป้าหมายถัดไป ไม่ได้เปิดเป็นฟีเจอร์:'],
			bullets: [
				'OCR tool — ยังมีแค่หน้าตั้งค่าของ OCR ยังไม่ผูกเข้า agent',
				'การกรองข้อมูลอ่อนไหว (redaction) ก่อนข้อมูลออกจากเครื่อง',
				'ให้ agent ทำงานตามเวลา (scheduled agent trigger) — ตัวจัดตารางมีไว้สำหรับแจ้งเตือนและสำรองข้อมูล',
				'อ่าน PDF/รูป หรือหน้าเว็บที่ต้องรัน JavaScript ด้วย web_fetch',
				'journal/daily notes, session review/consolidate และ undo card'
			]
		},
		{
			id: 'update',
			q: 'อัปเดตอย่างไร?',
			paragraphs: [
				'เปิดหน้า «เกี่ยวกับโปรแกรม» ในแอป (#/admin/about) แล้วกด «ตรวจอัปเดต» — ตรวจ GitHub Releases ดาวน์โหลดไฟล์ที่ตรงกับระบบ ตรวจ SHA-256 แล้วรีสตาร์ทเป็นรุ่นใหม่ให้.',
				'หรือดาวน์โหลดจากหน้า Releases แล้วติดตั้งทับ.'
			]
		},
		{
			id: 'uninstall',
			q: 'ถอนการติดตั้งอย่างไร ข้อมูลหายไหม?',
			paragraphs: [
				'Windows (Setup): Settings → Apps → หลังบ้าน → ถอน · Windows (portable): ลบโฟลเดอร์ที่แตกไว้ · Linux: ลบ ~/.local/bin/bo ไฟล์เมนู และไอคอน.',
				'ข้อมูลใน %APPDATA%\\backoffice (Windows) หรือ ~/.config/backoffice (Linux) ไม่ถูกลบ — ลบเองเมื่อไม่ต้องการแล้ว.'
			]
		},
		{
			id: 'erp',
			q: 'ต่างจาก ERP อย่างไร?',
			paragraphs: [
				'หลังบ้านโฟกัสงานหลังบ้านส่วนตัวที่ทำจริงจัง: ledger 2 เล่ม เอกสารการค้าไทย 8 ชนิด รายงาน แจ้งเตือน และผู้ช่วย AI บนข้อมูลชุดเดียว — ไม่ใช่ ERP เต็มรูป และไม่รวมงบการเงินเต็มรูปแบบ.'
			]
		}
	] satisfies FaqItem[],
	moreTitle: 'อ่านต่อ',
	more: [
		{ href: '/docs/install/', label: 'ติดตั้งและอัปเดต' },
		{ href: '/docs/cli/', label: 'คำสั่ง bo (CLI)' },
		{ href: '/docs/data/', label: 'ข้อมูล สำรอง และความปลอดภัย' }
	] satisfies NavItem[]
};

export const notFound = {
	eyebrow: '404',
	title: 'ไม่พบหน้านี้',
	text: 'ลิงก์อาจเปลี่ยนไปแล้ว หรือหน้านี้ไม่มีอยู่ — กลับไปเริ่มที่หน้าแรกหรือดูเอกสารได้',
	home: { label: 'กลับหน้าแรก', href: '/' } satisfies LinkText,
	docs: { label: 'เปิดเอกสาร', href: '/docs/' } satisfies LinkText
};

// Labels shared across routes and components.
export const ui = {
	exampleTag: 'ตัวอย่าง',
	opensExternal: 'เปิดในแท็บใหม่',
	backToTop: 'ขึ้นบนสุด',
	docsSidebarTitle: 'เอกสาร',
	homeBreadcrumb: 'หน้าแรก',
	downloadCtaShort: 'ดาวน์โหลด',
	tocTitle: 'ในหน้านี้',
	siteName: 'หลังบ้าน (backoffice)',
	homeAria: 'หลังบ้าน (backoffice) — หน้าแรก',
	shotAltPrefix: 'ภาพหน้าจอแอป: '
};
