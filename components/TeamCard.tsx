import * as Accordion from '@radix-ui/react-accordion';

interface TeamMember {
  id: string | number;
  name: string;
  image: string;
  position: string;
  brief: string;
}

interface TeamCardProps {
  member: TeamMember;
}

const TeamCard: React.FC<TeamCardProps> = ({ member }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg p-4 flex flex-col mt-20">
    <div className="w-full h-72 mb-4">
      <img
        src={member.image}
        alt={member.name}
        className="w-full h-full object-cover object-top rounded"
      />
    </div>
    <Accordion.Root type="single" collapsible className="w-full">
      <Accordion.Item value={`item-${member.id}`} className="group">
        <Accordion.Header>
          <Accordion.Trigger className="group flex flex-col items-start w-full text-left py-2 px-4 text-xl font-bold primary-color dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-800 rounded transition-all">
            <div className="flex justify-between items-center w-full">
              <span>{member.name}</span>
              <span className="ml-2 text-2xl">
                <span className="group-data-[state=open]:hidden">+</span>
                <span className="hidden group-data-[state=open]:inline">−</span>
              </span>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 font-bold mt-1 whitespace-pre-line">
              {member.position}
            </div>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className="px-4 py-2 text-gray-700 dark:text-gray-300 text-justify whitespace-pre-line">
          {member.brief}
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  </div>
  )
}

export default TeamCard