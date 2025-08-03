import { motion } from 'framer-motion';
import { HiUsers, HiLightBulb, HiAcademicCap } from 'react-icons/hi';

const About = () => {
  const aboutSections = [
    {
      icon: HiUsers,
      title: "Who I Help",
      description: "Corporate teams, executives, and individuals looking to enhance their communication skills, leadership presence, and emotional intelligence in professional settings."
    },
    {
      icon: HiLightBulb,
      title: "What I Believe",
      description: "Every person has the potential to become an effective communicator and leader. With the right guidance, practice, and mindset, anyone can transform their professional relationships."
    },
    {
      icon: HiAcademicCap,
      title: "How I Train",
      description: "Through interactive workshops, personalized coaching, and practical exercises that create lasting behavioral change. I focus on real-world application over theoretical concepts."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 lg:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About My Approach
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto px-4">
            With over 8 years of experience in corporate training and executive coaching, 
            I specialize in transforming workplace communication and leadership dynamics.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {aboutSections.map((section, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gray-50 dark:bg-gray-800 p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 dark:bg-primary-900 rounded-full mb-4 lg:mb-6"
              >
                <section.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600 dark:text-primary-400" />
              </motion.div>
              
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 lg:mb-4">
                {section.title}
              </h3>
              
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                {section.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional About Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 sm:mt-12 lg:mt-16 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 lg:p-8 xl:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Why Choose Professional Training?
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                In today's competitive business environment, soft skills are the differentiator that sets successful professionals apart. 
                Whether you're leading a team, presenting to clients, or navigating workplace challenges, strong communication and 
                leadership skills are essential for career growth.
              </p>
              <div className="space-y-2 sm:space-y-3">
                {[
                  "Improve team collaboration by 40%",
                  "Enhance leadership presence and confidence",
                  "Master difficult conversations and conflict resolution",
                  "Build stronger client and stakeholder relationships"
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-primary-600 rounded-full" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative"
            >
              <motion.img
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Professional training session"
                className="w-full h-48 sm:h-64 lg:h-80 object-cover rounded-xl shadow-lg"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;