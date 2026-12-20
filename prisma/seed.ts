
import { prisma } from "@/lib/prisma";

const companies = [
    { name: "Samyak Infotech", slug: "samyak-infotech", domain: "samyak.com" },
    { name: "Thinkwik", slug: "thinkwik", domain: "thinkwik.com" },
    { name: "Radixweb", slug: "radixweb", domain: "radixweb.com" },
    { name: "HCLTech", slug: "hcltech", domain: "hcltech.com" },
    { name: "Conneqtion Group", slug: "conneqtion-group", domain: "conneqtiongroup.com" },
    { name: "Incubyte", slug: "incubyte", domain: "incubyte.co" },
    { name: "MeMighty", slug: "memighty", domain: "memighty.com" },
    { name: "Ishitiva Robotic Systems", slug: "ishitiva-robotic-systems", domain: "ishitiva.in" },
    { name: "GN Websoft", slug: "gnwebsoft", domain: "gnwebsoft.com" },
    { name: "Silent Infotech", slug: "silent-infotech", domain: "silentinfotech.com" },
    { name: "Datatech Alpha", slug: "datatech-alpha", domain: "datatechalpha.com" },
    { name: "Kody Technolab", slug: "kody-technolab", domain: "kodytechnolab.com" },
    { name: "Einnosys", slug: "einnosys", domain: "einnosys.com" },
    { name: "Meditab", slug: "meditab", domain: "meditab.com" },
    { name: "GKN Aerospace", slug: "gkn-aerospace", domain: "gknaerospace.com" },
    { name: "Alpha ERP Solutions", slug: "alpha-erp-solutions", domain: "alphaerpsolutions.com" },
    { name: "Synoverge", slug: "synoverge-technologies", domain: "synoverge.com" },
    { name: "eInfochips", slug: "einfochips", domain: "einfochips.com" },
    { name: "E2M Solutions", slug: "e2m-solutions", domain: "e2msolutions.com" },
    { name: "PlayPower Labs", slug: "playpower-labs", domain: "playpowerlabs.com" },
    { name: "MLVeda", slug: "mlveda", domain: "mlveda.com" },
    { name: "Zeus Learning", slug: "zeus-learning", domain: "zeuslearning.com" },
    { name: "Finlogic Technologies (NJ Group)", slug: "finlogic-technologies", domain: "njtechnologies.in" },
    { name: "SRK Diamonds", slug: "srk-diamonds", domain: "srk.one" },
    { name: "Maruti Techlabs", slug: "maruti-techlabs", domain: "marutitech.com" },
    { name: "Marico", slug: "marico", domain: "marico.com" },
    { name: "Armakuni", slug: "armakuni", domain: "armakuni.com" },
    { name: "Tech Extensor", slug: "tech-extensor", domain: "techextensor.com" },
    { name: "Aptologics", slug: "aptologics", domain: "aptologics.com" },
    { name: "Medkart", slug: "medkart-pharmacy", domain: "medkart.in" },
    { name: "Optimumbrew", slug: "optimumbrew", domain: "optimumbrew.com" },
    { name: "Raapyd (Alticon Technologies)", slug: "raapyd", domain: "raapyd.com" },
    { name: "Intellytics Solutions", slug: "intellytics-solutions", domain: "intellyticssolutions.com" },
    { name: "TCS", slug: "tata-consultancy-services", domain: "tcs.com" },
    { name: "FXIS AI", slug: "fxis-ai", domain: "fxis.ai" },
    { name: "Equilym Technologies", slug: "equilym-technologies", domain: "equilym.com" },
    { name: "Odysseus Solutions", slug: "odysseus-solutions", domain: "odysseussolutions.com" },
    { name: "Webelight", slug: "webelight", domain: "webelight.com" },
    { name: "Kenex AI", slug: "kenexai", domain: "kenexai.com" },
    { name: "Tuvoc", slug: "tuvoc-technologies", domain: "tuvoc.com" },
    { name: "Simform", slug: "simform", domain: "simform.com" },
];

async function main() {
    console.log(`Seeding ${companies.length} companies...`);

    for (const company of companies) {
        await prisma.company.upsert({
            where: {
                slug: company.slug,
            },
            update: {
                name: company.name,
                domain: company.domain,
            },
            create: company,
        });
    }

    console.log("Companies seeded successfully.");
}

main()
    .catch((error) => {
        console.error("Error seeding companies:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
