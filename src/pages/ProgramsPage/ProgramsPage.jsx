import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import { PROJECTS_LIST } from '../../data/siteData';
import './ProgramsPage.css';

const PROGRAMME_DETAILS = {
  education: { title:'Education Programme', eyebrow:'Education Programme', image:'/assets/img/web/project-details-img-1.jpg', intro:'The Education Programme of Kinjal Bharat Foundation is dedicated to providing quality education to every child, regardless of their socio-economic background. We focus on supporting underprivileged and rural children by offering access to free learning resources, study materials, and digital education facilities. Through this initiative, we aim to bring school drop-out children back into the education system. We also organize career guidance, skill development, and personality development sessions to help students build a brighter and more confident future.', challenges:'Many children face barriers such as financial difficulties, lack of awareness, and limited access to educational resources. Kinjal Bharat Foundation addresses these challenges by providing free books, uniforms, scholarships, and mentorship programs. We also use digital learning tools and volunteer educators to make education more accessible and engaging.', result:'This programme has positively impacted the lives of many children by helping them continue their education and achieve their goals. Several students have successfully completed their schooling and are moving towards higher education. Our mission is to empower every child through education and create a better future for society.', category:'Education Programme', focusArea:'Child Education & Development', beneficiaries:'Underprivileged Children', startDate:'2024' },
  livelihood: { title:'Livelihood Programme', eyebrow:'Livelihood Programme', image:'/assets/img/web/service-2.jpg', intro:'The Livelihood Programme of Kinjal Bharat Foundation is dedicated to providing sustainable income opportunities to underprivileged communities. We focus on empowering individuals through skill development, vocational training, and entrepreneurship support. Through this initiative, we aim to create self-sufficient families and reduce poverty in rural areas. We also organize workshops and seminars to promote awareness about financial literacy and social entrepreneurship.', challenges:'Many individuals face barriers such as financial difficulties, lack of awareness, and limited access to livelihood opportunities. Kinjal Bharat Foundation addresses these challenges by providing skill development programs, vocational training, and entrepreneurship support. We also use digital platforms and volunteer experts to make livelihood empowerment more accessible and engaging.', result:'This programme has positively impacted the lives of many individuals by helping them develop new skills and start their own businesses. Several participants have successfully established their enterprises and are contributing to their communities. Our mission is to empower every individual through livelihood opportunities and create a better future for society.', category:'Livelihood Programme', focusArea:'Sustainable Livelihoods', beneficiaries:'Underprivileged Individuals', startDate:'2024' },
  disability: { title:'Disability Programme', eyebrow:'Disability Programme', image:'/assets/img/web/service-3.jpg', intro:'The Disability Programme of Kinjal Bharat Foundation is dedicated to providing inclusive opportunities and support to individuals with disabilities. We focus on empowering them through skill development, vocational training, and entrepreneurship support. Through this initiative, we aim to create self-sufficient families and reduce poverty in rural areas. We also organize workshops and seminars to promote awareness about financial literacy and social entrepreneurship.', challenges:'Many individuals face barriers such as financial difficulties, lack of awareness, and limited access to livelihood opportunities. Kinjal Bharat Foundation addresses these challenges by providing skill development programs, vocational training, and entrepreneurship support. We also use digital platforms and volunteer experts to make livelihood empowerment more accessible and engaging.', result:'This programme has positively impacted the lives of many individuals by helping them develop new skills and start their own businesses. Several participants have successfully established their enterprises and are contributing to their communities. Our mission is to empower every individual through livelihood opportunities and create a better future for society.', category:'Disability Programme', focusArea:'Inclusive Development', beneficiaries:'Individuals with Disabilities', startDate:'2024' },
  'women-empowerment': { title:'Women - Empowerment Programme', eyebrow:'Women Empowerment', image:'/assets/img/web/service-4.jpg', intro:'The Women - Empowerment Programme of Kinjal Bharat Foundation is dedicated to providing sustainable income opportunities to underprivileged communities. We focus on empowering individuals through skill development, vocational training, and entrepreneurship support. Through this initiative, we aim to create self-sufficient families and reduce poverty in rural areas. We also organize workshops and seminars to promote awareness about financial literacy and social entrepreneurship.', challenges:'Many individuals face barriers such as financial difficulties, lack of awareness, and limited access to livelihood opportunities. Kinjal Bharat Foundation addresses these challenges by providing skill development programs, vocational training, and entrepreneurship support. We also use digital platforms and volunteer experts to make livelihood empowerment more accessible and engaging.', result:'This programme has positively impacted the lives of many individuals by helping them develop new skills and start their own businesses. Several participants have successfully established their enterprises and are contributing to their communities. Our mission is to empower every individual through livelihood opportunities and create a better future for society.', category:'Livelihood Programme', focusArea:'Sustainable Livelihoods', beneficiaries:'Underprivileged Individuals', startDate:'2024' },
  healthcare: { title:'Healthcare Programme', eyebrow:'Healthcare Programme', image:'/assets/img/web/donation-3.jpg', intro:'The Healthcare Programme of Kinjal Bharat Foundation is dedicated to providing accessible healthcare services and support to underserved communities. We focus on improving health outcomes through preventive care, medical assistance, and health education. Through this initiative, we aim to create self-sufficient families and reduce poverty in rural areas. We also organize workshops and seminars to promote awareness about financial literacy and social entrepreneurship.', challenges:'Many individuals face barriers such as financial difficulties, lack of awareness, and limited access to healthcare services. Kinjal Bharat Foundation addresses these challenges by providing preventive care, medical assistance, and health education. We also use digital platforms and volunteer experts to make healthcare more accessible and engaging.', result:'This programme has positively impacted the lives of many individuals by helping them develop new skills and start their own businesses. Several participants have successfully established their enterprises and are contributing to their communities. Our mission is to empower every individual through livelihood opportunities and create a better future for society.', category:'Healthcare Programme', focusArea:'Inclusive Development', beneficiaries:'Individuals with Disabilities', startDate:'2024' },
  agriculture: { title:'Agriculture Programme', eyebrow:'Agriculture Programme', image:'/assets/img/web/donation-1.jpg', intro:'The Agriculture Programme of Kinjal Bharat Foundation is dedicated to providing sustainable agricultural practices and support to farming communities. We focus on improving crop yields, promoting environmental sustainability, and enhancing the livelihoods of farmers. Through this initiative, we aim to create self-sufficient families and reduce poverty in rural areas. We also organize workshops and seminars to promote awareness about financial literacy and social entrepreneurship.', challenges:'Many individuals face barriers such as financial difficulties, lack of awareness, and limited access to agricultural resources. Kinjal Bharat Foundation addresses these challenges by providing sustainable farming practices, technical assistance, and agricultural education. We also use digital platforms and volunteer experts to make agricultural support more accessible and engaging.', result:'This programme has positively impacted the lives of many individuals by helping them develop new skills and start their own businesses. Several participants have successfully established their enterprises and are contributing to their communities. Our mission is to empower every individual through livelihood opportunities and create a better future for society.', category:'Agriculture Programme', focusArea:'Inclusive Development', beneficiaries:'Farmers and Rural Communities', startDate:'2024' },
  'child-welfare': { title:'Child Welfare Programme', eyebrow:'Child Welfare Programme', image:'/assets/img/web/donation-4.jpg', intro:'The Child Welfare Programme of Kinjal Bharat Foundation is dedicated to supporting children through care, protection, education, and essential support. Our work is focused on helping children grow in a safe and supportive environment.', challenges:'Children from underprivileged communities can face barriers to education, care, nutrition, and protection. The foundation works to support children and families through its social welfare initiatives.', result:'Our aim is to help children access opportunities, care, and support so they can build a brighter and more secure future.', category:'Child Welfare Programme', focusArea:'Child Welfare', beneficiaries:'Children in Need', startDate:'2024' },
  'food-distribution': { title:'Food Distribution Programme', eyebrow:'Food Distribution Programme', image:'/assets/img/web/donation-2.jpg', intro:'The Food Distribution Programme of Kinjal Bharat Foundation is dedicated to providing timely and adequate food supplies to communities in need. We focus on improving food security, ensuring nutritional balance, and promoting sustainable consumption. Through this initiative, we aim to create self-sufficient families and reduce poverty in rural areas. We also organize workshops and seminars to promote awareness about financial literacy and social entrepreneurship. education system. We also organize career guidance, skill development, and personality development sessions to help students build a brighter and more confident future.', challenges:'Many individuals face barriers such as financial difficulties, lack of awareness, and limited access to child welfare resources. Kinjal Bharat Foundation addresses these challenges by providing support and resources to children in need. We also use digital platforms and volunteer experts to make child welfare support more accessible and engaging.', result:'This programme has positively impacted the lives of many individuals by helping them develop new skills and start their own businesses. Several participants have successfully established their enterprises and are contributing to their communities. Our mission is to empower every individual through livelihood opportunities and create a better future for society.', category:'Agriculture Programme', focusArea:'Inclusive Development', beneficiaries:'Farmers and Rural Communities', startDate:'2024' }
};

const ProgramsPage = ({ program = 'education' }) => {
  const data = PROGRAMME_DETAILS[program] || PROGRAMME_DETAILS.education;
  const currentIndex = PROJECTS_LIST.findIndex((item) => item.id === program);
  const previousProject = PROJECTS_LIST[Math.max(0, currentIndex - 1)] || PROJECTS_LIST[0];
  const nextProject = PROJECTS_LIST[Math.min(PROJECTS_LIST.length - 1, currentIndex + 1)] || PROJECTS_LIST[PROJECTS_LIST.length - 1];

  return (
    <main className="programs-page">
      <PageBanner
        title={data.title}
        subtitle={data.eyebrow}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Our Programmes' },
          { label: data.title },
        ]}
      />

      <section className="program-detail-section">
        <div className="container">
          <div className="program-detail-grid">
            <div className="program-main-col">
              <div className="program-hero-img">
                <img src={data.image} alt={data.title} />
              </div>

              <span className="section-eyebrow">{data.eyebrow}</span>
              <h2 className="section-heading">{data.title}</h2>
              <p className="program-intro">{data.intro}</p>

              <div className="program-block">
                <h3>Challenges &amp; Solutions</h3>
                <p style={{ color: '#52665b', lineHeight: 1.7 }}>{data.challenges}</p>
              </div>

              <div className="program-block">
                <h3>Final Result &amp; Impact</h3>
                <p style={{ color: '#52665b', lineHeight: 1.7 }}>{data.result}</p>
              </div>
            </div>

            <aside className="program-sidebar">
              <div className="program-sidebar-card">
                <h3>Programme Information</h3>
                <div style={{ display: 'grid', gap: '10px', marginBottom: '20px', fontSize: '0.9rem' }}>
                  <div><strong>PROJECT:</strong> Kinjal Bharat Foundation</div>
                  <div><strong>CATEGORY:</strong> {data.category}</div>
                  <div><strong>FOCUS AREA:</strong> {data.focusArea}</div>
                  <div><strong>BENEFICIARIES:</strong> {data.beneficiaries}</div>
                  <div><strong>START DATE:</strong> {data.startDate}</div>
                </div>

              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="program-project-nav"><div className="container"><Link to={previousProject.path}>← Previous Project</Link><Link to={nextProject.path}>Next Project →</Link></div></section>
    </main>
  );
};

export default ProgramsPage;
