import * as Accordion from '@radix-ui/react-accordion';
import TeamCard from './TeamCard';

const defaultImage = "https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png";
const teamMembers = [
  {
    id: 1,
    name: "Nik Syahmi Nik Azlan",
    position: "C.A.(M), ACPA\nConsultant",
    image: "/team/nik-syahmi.png", // Replace with your actual path
    brief: "Nik Syahmi Nik Azlan is a Chartered Accountant and a licensed Company Secretary, bringing a wealth of expertise in corporate governance, financial reporting, and regulatory compliance.\n\nAs a member of the Malaysian Institute of Accountants (MIA), Nik Syahmi upholds the highest professional and ethical standards in his work. He is a proud graduate of Universiti Teknologi MARA (UiTM), where he obtained his Bachelor of Accounting with Honours. With a strong foundation in both accounting and corporate secretarial practices, he plays a key role in advising clients on statutory requirements, company structures, and best practices for sustainable growth.\n\nAt NSCO, he leads with integrity, ensuring that clients receive strategic and compliant solutions tailored to their business needs. Known for his attention to detail, leadership, and commitment to continuous improvement, Nik Syahmi mission to deliver trusted and professional financial and corporate advisory services."
  },
  {
    id: 2,
    name: "Mohd Amirul Mohd Isa",
    position: "C.A.(M), ACPA\nConsultant",
    image: "/team/amirul-isa.png",
    brief: "Mohd Amirul Mohd Isa brings visionary leadership and a deep commitment to excellence in accounting and business advisory.\n\nAs a Chartered Accountant and registered member of the Malaysian Institute of Accountants (MIA), Mohd Amirul upholds the highest standards of integrity, professionalism, and compliance in every aspect of his work. He is a graduate of Universiti Malaya (UM), where he earned his Bachelor of Accounting with Honours, laying a solid academic foundation for his professional journey with extensive experience in auditing, taxation, financial reporting, and business consulting.\n\nHis leadership is defined by strategic thinking, client-focused service, and a passion for mentoring the next generation of professionals. Through NSCO, he continues to support businesses across various sectors by offering practical, value-driven solutions that align with current regulations and evolving market needs."
  },
  {
    id: 3,
    name: "Nik Mu'az",
    position: "Associate Consultant",
    image: "/team/nik-muaz.png",
    brief: "Nik Mu'az is a dedicated and well-organized individual with experience in HR operations and administrative support. He graduated from Universiti Teknologi MARA (UiTM) with a Bachelor of Business Administration, where he gained a comprehensive understanding of organizational behavior, employee management, and business communication.\n\nHis strong interpersonal skills, attention to detail, and ability to maintain confidentiality have earned him a reputation as a reliable and trusted team member."
  },
  {
    id: 4,
    name: "Afiq Afnan",
    position: "Associate Consultant",
    image: "/team/afiq-afnan.png",
    brief: "Afiq is a dedicated and detail-oriented individual with a strong foundation in accounting principles and practices. He is a graduate of Universiti Poly-Tech Malaysia (UPTM), where he earned his Bachelor of Accounting with Honours. With a solid academic background, Afiq has developed a keen understanding of financial reporting, budgeting, taxation, and audit processes.\n\nHe is known for his analytical mindset, ability to work under pressure, and commitment to accuracy in financial documentation."
  },
  {
    id: 5,
    name: "Rabiatul Adawiyah",
    position: "Associate Consultant",
    image: "/team/rabiatul-adawiyah.png",
    brief: "Rabiatul is bringing with her a wealth of knowledge and leadership in financial and business operations. She graduated from Universiti Pendidikan Sultan Idris (UPSI) with a Bachelor of Accounting with Honours, equipping her with a strong academic foundation in accounting, auditing, and financial management.\n\nWith her excellent organizational skills and a strategic approach, Rabiatul oversees outsourcing functions, ensuring client satisfaction and operational efficiency."
  },
  {
    id: 6,
    name: "Amer Zharfan",
    position: "Associate Consultant",
    image: "/team/amer-zharfan.png",
    brief: "Amer has a strong academic background and a growing passion for accounting and business services. He graduated from Universiti Sains Islam Malaysia (USIM) with a Bachelor of Accounting with Honours, where he gained comprehensive knowledge in financial reporting, taxation, audit, and corporate governance.\n\nIn his current role, Amer supports in managing client accounts, preparing financial documents, and ensuring compliance with relevant regulations."
  },
  {
    id: 7,
    name: "Nurin Adriana",
    position: "Associate Consultant",
    image: "/team/nurin-adriana.png",
    brief: "Nurin is known for her strategic thinking, analytical mindset, and results-driven approach. She holds a Bachelor of Accounting with Honours from Universiti Malaysia Terengganu (UMT), where she built a strong foundation in financial analysis, management accounting, and business planning. \n\nIn her current role, Nurin is responsible for developing and implementing strategies that drive growth, improve operational efficiency, and strengthen the company’s market position."
  },
  {
    id: 8,
    name: "Yasmin Amirah",
    position: "Associate Consultant",
    image: "/team/yasmin-amirah.png",
    brief: "Yasmin Amirah is bringing strong financial leadership and in-depth knowledge of accounting and corporate finance to the organization. She is a graduate of Universiti Utara Malaysia (UUM), where she earned her Bachelor of Accounting with Honours. \n\nWith a sharp eye for detail and a solid grasp of financial systems, Yasmin oversees the full spectrum of financial activities, including financial reporting, cash flow management, and regulatory compliance. Her strategic approach ensures that the company maintains financial stability while supporting growth initiatives."
  },
  {
    id: 9,
    name: "Amirah Zakirah",
    position: "Junior Associate Consultant",
    image: "/team/amirah-zakirah.png",
    brief: "Amirah Zakirah is a creative and detail-oriented individual with a strong background in business and communication. She graduated from Kolej Vokasional Kajang with a Diploma in Business Administration, where she developed essential skills in marketing, branding, and strategic planning. \n\nIn her role, Zakirah is responsible for crafting engaging content that aligns with the company’s brand voice and business goals. She excels in planning and executing content campaigns across multiple platforms, ensuring consistency, relevance, and audience engagement."
  },
  {
    id: 10,
    name: "Darayani Damia",
    position: "Junior Associate Consultant",
    image: "/team/darayani-damia.png",
    brief: "Darayani Damia is dedicated with a strong academic background in finance and governance. She graduated from International Islamic College (IIC) with a Diploma in Islamic Banking and Finance, equipping her with knowledge in Shariah-compliant financial practices, corporate governance, and regulatory compliance. \n\nShe supports the company secretary in handling corporate documentation, maintaining statutory records, and ensuring timely compliance with company laws and regulations."
  }
]

const Team = () => {
  const firstRow = teamMembers.slice(0, 2);
  const remainingRows = teamMembers.slice(2);

  return (
    <section id="team" className="dark:bg-gray-900 min-h-screen pt-40">
      <div className="w-full h-[600px] bg-cover bg-center" style={{ backgroundImage: "url(/img/home-3.png)", backgroundPosition: 'center', }}>
        {/* Optional overlay */}
        <div className="w-full h-full flex items-center justify-center">
          
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 pt-5 pb-20 text-center">
        <h1 className="primary-color text-3xl md:text-4xl font-bold pb-5">Meet Our Team</h1>
        <p className="text-lg leading-7 text-gray-700 dark:text-gray-300">
          NSCO has experience working with various businesses, from large corporations to small startups.
          We know how to improve business performance through practical accounting, tax, and business solutions.
        </p>

        {/* First Row - 2 Columns */}
        <div className="flex justify-center flex-wrap gap-6 w-full">
          {firstRow.map((member) => (
            <div className="w-full md:w-1/3 max-w-sm" key={member.id}>
              <TeamCard member={member} />
            </div>
          ))}
        </div>

        {/* Remaining Rows - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-20">
          {remainingRows.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team