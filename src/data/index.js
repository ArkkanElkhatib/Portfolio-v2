import Arkscale from './images/arkscale.jpg'
import AllStarCleaning from './images/all-star-cleaning.jpg'
import OctopathTeamBuilder from './images/OctopathTeamBuilder.png'

export const experience = [
    {
        'title': 'Full Stack Developer',
        'duration': 'Jan 2025 - Present',
        'org': 'Self-employed',
        'href': 'https://arkkan.ca',
        'desc': 'Developed custom software solutions for small businesses and individual clients, focusing on web applications, automation tools, and business workflows. Collaborate directly with clients to gather requirements, design and develop scalable solutions, and provide ongoing maintenance and support. Manage all aspects of the development cycle, from planning and UI/UX to deployment and client training.',
        'tech': [
            'JavaScript', 'React', 'Express', 'SQL'
        ]
    },
    {
        'title': 'Programmer Analyst',
        'duration': 'Aug - Nov 2024',
        'org': 'Agriculture and Agri-Food Canada',
        'href': 'https://agriculture.canada.ca/en',
        'desc': 'Developed interactive Proof of Concept (PoC) solutions using Microsoft Power Platform, .NET, and JavaScript to showcase technical feasibility, drive stakeholder engagement, and support iterative requirements gathering.Collaborated cross-functionally to align business needs with scalable technical approaches, accelerating decision - making and solution design.',
        'tech': [
            'JavaScript', 'C#', '.NET', 'Oracle DB', 'Power Automate', 'Power BI', 'Power Apps'
        ]
    },
    {
        'title': 'Full Stack Developer',
        'duration': '2022 - 2023',
        'org': 'Agriculture and Agri-Food Canada',
        'href': 'https://agriculture.canada.ca/en',
        'desc': 'Contributed to the development of a migration tool to transition data from a legacy Spring Boot platform to a modern microservices - based Spring Boot architecture.Collaborated with the System Designer to architect and implement a comprehensive suite of integration and load tests via Web API calls, ensuring data integrity, reliability, and performance under high - throughput conditions.',
        'tech': [
            'React', 'Spring Boot', 'Python', 'Java', 'Open API', 'Docker', 'Postgres', 'CI/CD'
        ]
    },
    {
        'title': 'Full Stack Developer',
        'duration': 'May - Dec 2021',
        'org': 'Agriculture and Agri-Food Canada',
        'href': 'https://agriculture.canada.ca/en',
        'desc': 'Maintained and enhanced legacy web applications through bug fixes, codebase modernization, test suite improvements, and implementation of custom client - requested features.Actively collaborated with clients to gather requirements, streamline their workflows, and deliver tailored solutions—including program scripts, proprietary user guides, and detailed documentation of application functionality.',
        'tech': [
            'Java', 'Spring Boot', 'SQL', 'Postgres', 'Angular.js', 'JUnit', 'Python', 'JSP'
        ]
    },
    {
        'title': 'Teaching Assistant',
        'duration': 'Jan - Apr 2021',
        'org': 'Carleton University',
        'href': 'https://carleton.ca/',
        'desc': 'Maintained and enhanced legacy web applications through bug fixes, codebase modernization, test suite improvements, and implementation of custom client - requested features.Actively collaborated with clients to gather requirements, streamline their workflows, and deliver tailored solutions—including program scripts, proprietary user guides, and detailed documentation of application functionality.',
        'tech': [
            'PowerPoint', 'Word', 'LaTeX', 'Java', 'Python'
        ]
    }
]

export const projects = [
    {
        'title': 'Arkscale',
        'href': 'https://arkscale.xyz',
        'deployed': true,
        'domain': true,
        'image': Arkscale,
        'desc': "While developing websites, especially if JRPG's were involved, I frequently came across images of very low resolution that I wanted a seamless method of upscaling. As such, I developed a Python script using the Python Imaging Library (PIL) and open-source AI libraries to do such. Using Python's streamlit framework, I bundled that Python script into a Docker container for smealess deloyement and access through Google Cloud Platform (GCP)",
        'tech': [
            'Python', 'PIL', 'Docker', 'Streamlit', 'GCP'
        ]
    },
    {
        'title': 'All-Star Cleaning',
        'href': 'https://all-star-cleaning-768713799081.us-east1.run.app',
        'deployed': true,
        'domain': false,
        'image': AllStarCleaning,
        'desc': "A website developed for a local cleaning business in Ottawa to help manage their bookings. While still in development, it takes advantage of Next.js' SSG to allow for better search engine optimization than native React would allow while incorporating Calendly for a more client-friendly booking system and calender management.",
        'tech': [
            'React', 'Next.js', 'Tailwind', 'Docker', 'GCP'
        ]
    },
    {
        'title': 'Octopath Team Builder',
        'href': '',
        'deployed': false,
        'domain': false,
        'image': OctopathTeamBuilder,
        'desc': "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
        'tech': [
            'React', 'Tailwind', 'Docker', 'GCP'
        ]
    },
]
