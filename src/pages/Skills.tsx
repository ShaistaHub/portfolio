import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Database, Server, Smartphone, Cloud, Wrench } from 'lucide-react';

const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code,
      skills: [
        { name: 'React', level: 95 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'HTML/CSS', level: 98 },
      ],
      color: 'blue',
    },
    {
      title: 'Backend Development',
      icon: Server,
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 88 },
        { name: 'Python', level: 20 },
        { name: 'REST APIs', level: 95 },
      ],
      color: 'green',
    },
    {
      title: 'Database & Cloud',
      icon: Database,
      skills: [
        { name: 'MongoDB', level: 80 },
        { name: 'AWS', level: 82 },
      ],
      color: 'purple',
    },
    // {
    //   title: 'Mobile Development',
    //   icon: Smartphone,
    //   skills: [
    //     { name: 'React Native', level: 85 },
    //     { name: 'Flutter', level: 75 },
    //     { name: 'iOS (Swift)', level: 70 },
    //     { name: 'Android (Java)', level: 68 },
    //   ],
    //   color: 'orange',
    // },
    {
      title: 'DevOps & Tools',
      icon: Wrench,
      skills: [
        { name: 'Git/GitHub', level: 95 },
      ],
      color: 'indigo',
    },
    {
      title: 'Cloud Services',
      icon: Cloud,
      skills: [
        { name: 'AWS EC2/S3', level: 85 },
        { name: 'Vercel/Netlify', level: 90 },
        { name: 'Firebase', level: 80 },
      ],
      color: 'teal',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: 'from-blue-500 to-blue-600 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200',
      green: 'from-green-500 to-green-600 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200',
      purple: 'from-purple-500 to-purple-600 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200',
      orange: 'from-orange-500 to-orange-600 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200',
      indigo: 'from-indigo-500 to-indigo-600 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200',
      teal: 'from-teal-500 to-teal-600 bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-200',
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Skills & Expertise</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              I'm passionate about learning new technologies and staying up-to-date with the latest trends 
              in web development. Here are the tools and technologies I work with.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              const colorClasses = getColorClasses(category.color);
              const [gradientClass, bgClass] = colorClasses.split(' bg-');
              
              return (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  {/* Category Header */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 bg-${bgClass} rounded-xl mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-6">{category.title}</h3>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: (index * 0.2) + (skillIndex * 0.1) }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-gray-700 dark:text-gray-300">
                            {skill.name}
                          </span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <motion.div
                            className={`bg-gradient-to-r ${gradientClass} h-2 rounded-full`}
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{ 
                              duration: 1, 
                              delay: (index * 0.2) + (skillIndex * 0.1) + 0.5,
                              ease: "easeOut"
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Additional Info */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl inline-block">
              <h3 className="text-2xl font-bold mb-4">Always Learning</h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
                Technology evolves rapidly, and I believe in continuous learning. I'm currently exploring 
                AI/ML integration in web applications, Web3 technologies, and advanced cloud architecture patterns.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;