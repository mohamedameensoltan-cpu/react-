// React Components for the CV Project
const { useState, useEffect } = React;

// Projects Component
function Projects() {
    const [projects, setProjects] = useState([
        {
            id: 1,
            title: "موقع شخصي تفاعلي",
            description: "موقع شخصي باستخدام React وتقنيات الويب الحديثة",
            technologies: ["React", "CSS3", "JavaScript"],
            status: "مكتمل"
        },
        {
            id: 2,
            title: "تطبيق إدارة المهام",
            description: "تطبيق ويب لإدارة المهام اليومية",
            technologies: ["JavaScript", "HTML5", "CSS3"],
            status: "قيد التطوير"
        },
        {
            id: 3,
            title: "منصة تعليمية",
            description: "منصة للتعلم الإلكتروني",
            technologies: ["React", "Node.js", "MongoDB"],
            status: "مخطط له"
        }
    ]);

    const [newProject, setNewProject] = useState({
        title: "",
        description: "",
        technologies: ""
    });

    const addProject = () => {
        if (newProject.title && newProject.description) {
            const project = {
                id: projects.length + 1,
                title: newProject.title,
                description: newProject.description,
                technologies: newProject.technologies.split(','),
                status: "مخطط له"
            };
            setProjects([...projects, project]);
            setNewProject({ title: "", description: "", technologies: "" });
        }
    };

    return React.createElement('div', { className: 'react-projects' },
        React.createElement('h3', null, 'المشاريع والإنجازات'),
        React.createElement('div', { className: 'projects-grid' },
            projects.map(project =>
                React.createElement('div', { 
                    key: project.id, 
                    className: project-card ${project.status.replace(' ', '-')} 
                },
                    React.createElement('h4', null, project.title),
                    React.createElement('p', null, project.description),
                    React.createElement('div', { className: 'tech-tags' },
                        project.technologies.map((tech, index) =>
                            React.createElement('span', { key: index, className: 'tech-tag' }, tech)
                        )
                    ),
                    React.createElement('span', { className: status ${project.status.replace(' ', '-')} }, project.status)
                )
            )
        ),
        React.createElement('div', { className: 'add-project-form' },
            React.createElement('h4', null, 'إضافة مشروع جديد'),
            React.createElement('input', {
                type: 'text',
                placeholder: 'اسم المشروع',
                value: newProject.title,
                onChange: (e) => setNewProject({...newProject, title: e.target.value})
            }),
            React.createElement('textarea', {
                placeholder: 'وصف المشروع',
                value: newProject.description,
                onChange: (e) => setNewProject({...newProject, description: e.target.value})
            }),
            React.createElement('input', {
                type: 'text',
                placeholder: 'التقنيات (مفصولة بفاصلة)',
                value: newProject.technologies,
                onChange: (e) => setNewProject({...newProject, technologies: e.target.value})
            }),
            React.createElement('button', { onClick: addProject }, 'إضافة مشروع')
        )
    );
}

// Achievements Component
function Achievements() {
    const [achievements] = useState([
        "الحصول على تقدير امتياز في مقرر البرمجة",
        "المشاركة في مسابقة Hackathon الجامعية",
        "تطوير أول تطبيق ويب كامل",
        "تعلم React خلال 3 أشهر"
    ]);

    const [newAchievement, setNewAchievement] = useState("");

    const addAchievement = () => {
        if (newAchievement.trim()) {
            achievements.push(newAchievement);
            setNewAchievement("");
            // Force re-render
            ReactDOM.render(React.createElement(App), document.getElementById('react-app'));
        }
    };

    return React.createElement('div', { className: 'react-achievements' },
        React.createElement('h3', null, 'الإنجازات الشخصية'),
        React.createElement('ul', { className: 'achievements-list' },
            achievements.map((achievement, index) =>
                React.createElement('li', { key: index }, achievement)
            )
        ),
        React.createElement('div', { className: 'add-achievement' },
            React.createElement('input', {
                type: 'text',
                placeholder: 'إضافة إنجاز جديد...',
                value: newAchievement,
                onChange: (e) => setNewAchievement(e.target.value),
                onKeyPress: (e) => e.key === 'Enter' && addAchievement()
            }),
            React.createElement('button', { onClick: addAchievement }, 'إضافة')
        )
    );
}

// Main App Component
function App() {
    const [activeTab, setActiveTab] = useState('projects');

    return React.createElement('div', { className: 'react-app-container' },
        React.createElement('div', { className: 'tabs' },
            React.createElement('button', {
                className: activeTab === 'projects' ? 'active' : '',
                onClick: () => setActiveTab('projects')
            }, 'المشاريع'),
            React.createElement('button', {
                className: activeTab === 'achievements' ? 'active' : '',
                onClick: () => setActiveTab('achievements')
            }, 'الإنجازات')
        ),
        React.createElement('div', { className: 'tab-content' },
            activeTab === 'projects' ? React.createElement(Projects) : React.createElement(Achievements)
        )
    );
}

// Render React App
ReactDOM.render(React.createElement(App), document.getElementById('react-app'));