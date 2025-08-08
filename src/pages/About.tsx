import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, Award, GraduationCap, Briefcase } from 'lucide-react';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const timelineData = [
    {
      year: '2023',
      title: 'Junior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      type: 'work',
      description: 'Led development of microservices architecture serving 1M+ users.',
    },
    {
      year: '2021',
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      type: 'work',
      description: 'Built scalable web applications using React, Node.js, and AWS.',
    },
    {
      year: '2020',
      title: 'Frontend Developer',
      company: 'Creative Agency',
      type: 'work',
      description: 'Created responsive websites and interactive user experiences.',
    },
    {
      year: '2019',
      title: 'Computer Science Degree',
      company: 'University of Technology',
      type: 'education',
      description: 'Bachelor\'s degree with focus on software engineering and algorithms.',
    },
  ];

  const certifications = [
    'AWS Solutions Architect',
    'React Professional',
    'Node.js Certified',
    'Kubernetes Administrator',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          </motion.div>

          {/* Profile Section */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-900 rounded-2xl p-8 mb-12 shadow-xl">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAarPv_nD112hB76kSC1SwXTUnxDTLkwSE65pG1hDxH2s9qDsNp2qOSeRIL_1B9X74gvo&usqp=CAU?auto=compress&cs=tinysrgb&w=400"
                  alt="John Doe"
                  className="w-64 h-64 rounded-2xl object-cover mx-auto shadow-lg"
                />
              </div>
              <div className="lg:w-2/3 text-center lg:text-left">
                <h3 className="text-2xl font-bold mb-6">Shaista Afridi</h3>
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-4 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-5 h-5" />
                  <span>Peshawar, Pakistan</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  I'm a passionate full stack developer building 
                  scalable web applications. I love solving complex problems and creating 
                  intuitive user experiences that make a difference.
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  When I'm not coding, you can find me exploring new technologies, contributing 
                  to open source projects, or hiking in the beautiful Muree mountains. 
                  I believe in continuous learning and staying up-to-date with the latest industry trends.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  I'm currently focused on modern JavaScript frameworks, cloud architecture, 
                  and building applications that scale. Let's connect and build something amazing together!
                </p>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div variants={itemVariants} className="mb-12">
            <h3 className="text-2xl font-bold mb-8 text-center">Certifications</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full"
                >
                  <Award className="w-4 h-4" />
                  <span className="font-medium">{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-8 text-center">Experience & Education</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-purple-600 rounded-full" />
              
              {timelineData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg">
                      <div className="flex items-center gap-2 mb-2">
                        {item.type === 'work' ? (
                          <Briefcase className="w-5 h-5 text-blue-600" />
                        ) : (
                          <GraduationCap className="w-5 h-5 text-purple-600" />
                        )}
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          {item.year}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                      <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                        {item.company}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white dark:bg-gray-900 border-4 border-blue-600 rounded-full z-10" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;