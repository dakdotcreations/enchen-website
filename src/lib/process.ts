// The six-phase turnkey process. Shared by the homepage band and the /about process section.
export const PROCESS_STEPS = [
	{
		num: '01',
		title: 'Discovery Phase',
		short: 'Brief & site assessment',
		desc: "Define the client's budget and project scope, including site assessment.",
	},
	{
		num: '02',
		title: 'Concept Development',
		short: 'Concept & mood boards',
		desc: 'Create mood boards and concept designs to establish the overall look, feel, and direction of the space.',
	},
	{
		num: '03',
		title: 'Design Development',
		short: '3D, drawings & BOQs',
		desc: 'Produce detailed 3D renderings, architectural drawings, and Bills of Quantities (BOQs) for project execution.',
	},
	{
		num: '04',
		title: 'Procurement',
		short: 'Procurement',
		desc: 'Source and procure all required furniture, materials, and finishes in line with the approved design.',
	},
	{
		num: '05',
		title: 'Execution & Supervision',
		short: 'Site supervision',
		desc: 'Manage and supervise on-site works to ensure construction aligns with approved drawings and 3D visualisations.',
	},
	{
		num: '06',
		title: 'Installation & Handover',
		short: 'Installation & handover',
		desc: 'Install furniture and décor, address any final defects, and formally hand over the completed project.',
	},
] as const;
