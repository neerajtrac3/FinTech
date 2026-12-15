import { supabase } from '@/lib/customSupabaseClient';

// System admin UUID for migration articles
const SYSTEM_ADMIN_ID = '00000000-0000-0000-0000-000000000001';
const SHAHIDA_IQBAL_ID = '00000000-0000-0000-0000-000000000002';

function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function generateExcerpt(title, customExcerpt = null) {
  if (customExcerpt) return customExcerpt;
  
  const excerpts = {
    'government-digital-services-modernization': 'Explore comprehensive strategies for modernizing government digital services. Learn about best practices, implementation frameworks, and successful case studies from leading public sector organizations.',
    'enterprise-cloud-infrastructure-strategy': 'Discover how to build a robust cloud infrastructure strategy for enterprise environments. This article covers architecture patterns, cost optimization, and security considerations for large-scale deployments.',
    'banking-changes-curriculum-innovation-tech': 'An insightful analysis of how banking sector changes are driving curriculum innovation in technology organizations. Shahida Iqbal examines the evolving skill requirements and educational frameworks needed for the modern financial technology landscape.',
    'legacy-system-modernization-roadmap': 'Navigate the complex journey of legacy system modernization with our comprehensive roadmap. Learn proven strategies for migrating critical systems while minimizing business disruption and maximizing ROI.',
    'machine-learning-applications-enterprise': 'Uncover practical machine learning applications transforming enterprise operations. From predictive analytics to process automation, explore real-world implementations and their business impact.',
    'advanced-cybersecurity-defense-mechanisms': 'Master advanced cybersecurity defense mechanisms to protect your organization from evolving threats. This guide covers zero-trust architecture, threat intelligence, and proactive security strategies.',
    'distributed-systems-architecture-design': 'Learn the principles of designing robust distributed systems architecture. Explore scalability patterns, fault tolerance, and consensus algorithms that power modern distributed applications.',
    'infrastructure-automation-orchestration': 'Automate and orchestrate your infrastructure with modern DevOps practices. Discover tools, techniques, and best practices for achieving infrastructure as code and continuous deployment.',
    'regulatory-compliance-data-management': 'Navigate the complex landscape of regulatory compliance in data management. Understand GDPR, CCPA, and other frameworks while implementing practical compliance strategies.',
    'remote-work-technology-evolution': 'Track the evolution of remote work technology and its impact on modern organizations. Explore collaboration tools, security considerations, and cultural shifts driving the future of work.'
  };
  
  const slug = generateSlug(title);
  return excerpts[slug] || `An in-depth exploration of ${title.toLowerCase()}, covering key concepts, best practices, and industry insights.`;
}

function generateContent(title, slug) {
  const contentMap = {
    'government-digital-services-modernization': `
      <h2>The Digital Transformation Imperative</h2>
      <p>Government digital services are at a critical juncture. As citizen expectations evolve and technology advances at an unprecedented pace, public sector organizations must modernize their digital infrastructure to remain relevant and effective. This transformation goes beyond simple technology upgrades—it represents a fundamental shift in how governments engage with citizens, deliver services, and operate internally.</p>
      
      <h2>Key Pillars of Modernization</h2>
      <p>Successful digital service modernization rests on several key pillars: cloud-first architecture, API-driven integration, user-centric design, and data-driven decision making. These elements work together to create a cohesive ecosystem that serves citizens better while improving operational efficiency. Organizations that embrace these principles see significant improvements in service delivery times, user satisfaction scores, and cost efficiency.</p>
      
      <h2>Implementation Strategies</h2>
      <p>The path to modernization requires careful planning and phased execution. Leading government organizations typically start with high-impact, low-complexity services to build momentum and demonstrate value. This approach allows teams to learn, iterate, and refine their processes before tackling more complex transformations. Key success factors include executive sponsorship, cross-functional collaboration, and continuous stakeholder engagement.</p>
      
      <h2>Measuring Success and Future Outlook</h2>
      <p>Modern government digital services must be measured not just by technical metrics, but by their impact on citizen outcomes. Forward-thinking organizations are establishing comprehensive measurement frameworks that track user satisfaction, service completion rates, accessibility compliance, and cost per transaction. As we look ahead, emerging technologies like AI, blockchain, and advanced analytics promise to further transform how governments serve their citizens in the digital age.</p>
    `,
    'enterprise-cloud-infrastructure-strategy': `
      <h2>Building Cloud-First Foundations</h2>
      <p>Enterprise cloud infrastructure strategy has evolved from a tactical IT decision to a strategic business imperative. Organizations that successfully navigate this transition achieve unprecedented levels of scalability, resilience, and innovation velocity. The foundation of any successful cloud strategy lies in understanding your organization's unique requirements, constraints, and opportunities within the broader business context.</p>
      
      <h2>Architecture Patterns and Best Practices</h2>
      <p>Modern cloud architectures leverage a combination of patterns including microservices, serverless computing, and containerization to achieve optimal performance and cost efficiency. Multi-cloud and hybrid approaches offer flexibility and risk mitigation, while well-architected frameworks from leading cloud providers provide blueprints for building secure, scalable systems. Organizations must carefully balance innovation with stability, adopting proven patterns while remaining agile enough to embrace emerging technologies.</p>
      
      <h2>Security and Compliance Considerations</h2>
      <p>Security in cloud environments requires a paradigm shift from traditional perimeter-based approaches to zero-trust architectures and defense-in-depth strategies. Compliance frameworks such as SOC 2, ISO 27001, and industry-specific regulations must be baked into infrastructure design from day one. Leading organizations implement automated compliance checking, continuous security monitoring, and robust identity and access management to maintain security posture while enabling business agility.</p>
      
      <h2>Cost Optimization and Governance</h2>
      <p>Effective cloud cost management combines technical optimization with organizational governance. Strategies include rightsizing resources, leveraging reserved instances and savings plans, implementing automated scaling, and establishing clear accountability through showback and chargeback mechanisms. Successful enterprises view cloud costs not as overhead but as variable operating expenses that scale with business value, enabling more efficient resource allocation and faster time-to-market for new initiatives.</p>
    `,
    'banking-changes-curriculum-innovation-tech': `
      <h2>The Evolving Banking Technology Landscape</h2>
      <p>The banking sector is undergoing unprecedented transformation driven by digital innovation, regulatory changes, and shifting customer expectations. Traditional banking models are being disrupted by fintech startups, open banking initiatives, and emerging technologies like blockchain and artificial intelligence. This evolution is fundamentally changing the skills and competencies required of technology professionals in the financial services industry.</p>
      
      <h2>Curriculum Innovation for Modern Banking Technology</h2>
      <p>Educational institutions and corporate training programs are responding with innovative curriculum designs that bridge traditional banking knowledge with cutting-edge technology skills. Modern programs emphasize hands-on learning in areas such as payment systems architecture, regulatory technology (RegTech), cybersecurity, and cloud-native development. The most effective curricula combine theoretical foundations with practical projects that simulate real-world banking technology challenges.</p>
      
      <h2>Industry-Academia Collaboration</h2>
      <p>Successful curriculum innovation requires close collaboration between financial institutions and educational organizations. Leading banks are partnering with universities to develop specialized programs, offer internships, and contribute to curriculum design. These partnerships ensure that graduates enter the workforce with relevant, market-ready skills while keeping academic programs aligned with industry evolution. Guest lectures, case studies, and capstone projects provide students with direct exposure to current industry challenges and solutions.</p>
      
      <h2>Preparing for the Future of Financial Technology</h2>
      <p>As banking continues its digital transformation, technology professionals must develop not only technical skills but also domain expertise in financial services, regulatory frameworks, and customer experience design. The curriculum of tomorrow will likely emphasize continuous learning, adaptability, and cross-functional collaboration. Organizations that invest in comprehensive training programs and foster a culture of innovation will be best positioned to navigate the rapidly evolving banking technology landscape and deliver value to customers in new and meaningful ways.</p>
    `,
    'legacy-system-modernization-roadmap': `
      <h2>Understanding Legacy System Challenges</h2>
      <p>Legacy systems represent both a critical business asset and a significant technical challenge for modern organizations. These systems often contain decades of business logic, institutional knowledge, and mission-critical functionality that cannot be easily replaced. However, they also present obstacles to innovation, impose high maintenance costs, and create security vulnerabilities. A successful modernization roadmap must balance the need for transformation with business continuity and risk management.</p>
      
      <h2>Assessment and Planning Phase</h2>
      <p>Effective modernization begins with comprehensive assessment of existing systems, including technical architecture, business dependencies, integration points, and organizational capabilities. This discovery phase should identify quick wins, high-value opportunities, and potential risks. Stakeholder interviews, code analysis, and dependency mapping create a clear picture of the current state and inform strategic decisions about modernization approaches—whether to refactor, replatform, rebuild, or replace specific components.</p>
      
      <h2>Phased Modernization Strategies</h2>
      <p>Rather than attempting a risky "big bang" replacement, successful organizations adopt phased modernization strategies that deliver incremental value while managing risk. Common approaches include the strangler fig pattern (gradually replacing functionality), API wrapping (exposing legacy functionality through modern interfaces), and data migration (moving to modern data platforms while maintaining application compatibility). Each phase should deliver tangible business value and reduce technical debt while maintaining system stability and user confidence.</p>
      
      <h2>Sustaining Modernization Momentum</h2>
      <p>Legacy modernization is a journey, not a destination. Organizations must establish governance frameworks, secure ongoing executive sponsorship, and build internal capabilities to sustain modernization efforts over time. This includes training teams on new technologies, establishing architectural standards, implementing continuous integration and deployment practices, and measuring progress through clear metrics. Success requires balancing short-term delivery pressures with long-term architectural goals, ensuring that today's modern systems don't become tomorrow's legacy challenges.</p>
    `,
    'machine-learning-applications-enterprise': `
      <h2>Enterprise ML Adoption Landscape</h2>
      <p>Machine learning has evolved from experimental technology to essential enterprise capability. Organizations across industries are deploying ML applications to solve complex business problems, automate decision-making, and unlock insights from vast data assets. However, successful enterprise ML goes beyond proof-of-concept demonstrations to production-ready systems that deliver measurable business value at scale. This requires careful attention to data quality, model governance, and operational excellence.</p>
      
      <h2>Practical Use Cases and Applications</h2>
      <p>Enterprise ML applications span a wide range of use cases: predictive maintenance reducing equipment downtime, fraud detection protecting financial transactions, recommendation engines personalizing customer experiences, and natural language processing automating document analysis. Each application requires careful problem definition, appropriate algorithm selection, and integration with existing business processes. The most successful implementations start with clearly defined business objectives and measurable success criteria rather than technology-first approaches.</p>
      
      <h2>MLOps and Production Deployment</h2>
      <p>Moving ML models from development to production requires robust MLOps practices that address model versioning, automated training pipelines, performance monitoring, and continuous improvement. Leading organizations establish model registries, implement A/B testing frameworks, and create feedback loops that enable models to learn from production data. This operational discipline ensures that ML applications remain accurate, reliable, and compliant with regulatory requirements while scaling to handle enterprise workloads.</p>
      
      <h2>Building ML Capabilities and Culture</h2>
      <p>Sustainable ML success requires more than technology—it demands organizational capabilities, cross-functional collaboration, and a culture of experimentation. Data scientists must work closely with domain experts, engineers, and business stakeholders to develop solutions that address real needs. Organizations should invest in training programs, establish centers of excellence, and create communities of practice that share knowledge and best practices. By democratizing ML capabilities and fostering data-driven decision making throughout the organization, enterprises can unlock the full potential of machine learning to drive innovation and competitive advantage.</p>
    `,
    'advanced-cybersecurity-defense-mechanisms': `
      <h2>The Evolving Threat Landscape</h2>
      <p>Modern cybersecurity threats have grown increasingly sophisticated, automated, and targeted. Advanced persistent threats (APTs), ransomware-as-a-service, and supply chain attacks demonstrate that traditional perimeter-based defenses are no longer sufficient. Organizations must adopt a defense-in-depth strategy that assumes breach and focuses on rapid detection, containment, and recovery. This paradigm shift requires new technologies, processes, and organizational mindsets to effectively protect critical assets in today's threat environment.</p>
      
      <h2>Zero Trust Architecture Implementation</h2>
      <p>Zero trust architecture represents a fundamental rethinking of security models, operating on the principle of "never trust, always verify." This approach requires strong identity verification, micro-segmentation of networks, least-privilege access controls, and continuous monitoring of all activities. Implementation typically follows a phased approach: starting with identity and access management, extending to network segmentation, and ultimately encompassing all data, applications, and infrastructure. Organizations that successfully implement zero trust see significant reductions in breach impact and improved security posture.</p>
      
      <h2>Threat Intelligence and Proactive Defense</h2>
      <p>Advanced cybersecurity defense relies heavily on threat intelligence to anticipate and prevent attacks before they succeed. This includes monitoring dark web forums, analyzing attack patterns, sharing intelligence within industry groups, and leveraging machine learning to detect anomalies. Security operations centers (SOCs) use threat intelligence platforms to prioritize alerts, hunt for threats proactively, and respond to incidents more effectively. The integration of threat intelligence with security orchestration and automated response (SOAR) platforms enables organizations to respond to threats at machine speed.</p>
      
      <h2>Building Security Resilience</h2>
      <p>True cybersecurity resilience extends beyond preventing breaches to ensuring business continuity when security incidents occur. This requires comprehensive incident response planning, regular tabletop exercises, automated backup and recovery systems, and clear communication protocols. Organizations should regularly test their defenses through red team exercises, vulnerability assessments, and penetration testing. By combining technical controls with organizational preparedness and a security-aware culture, enterprises can build resilience that enables them to withstand, recover from, and learn from security incidents while maintaining stakeholder trust.</p>
    `,
    'distributed-systems-architecture-design': `
      <h2>Fundamentals of Distributed Systems</h2>
      <p>Distributed systems architecture enables modern applications to achieve unprecedented scale, reliability, and performance by distributing workloads across multiple nodes and geographic locations. However, this distribution introduces complexity in the form of network partitions, eventual consistency, and coordination challenges. Understanding the fundamental trade-offs described by the CAP theorem and designing systems that gracefully handle partial failures is essential for building robust distributed applications that meet user expectations and business requirements.</p>
      
      <h2>Scalability Patterns and Techniques</h2>
      <p>Achieving scalability in distributed systems requires careful application of proven patterns including horizontal scaling, load balancing, caching, database sharding, and asynchronous processing. Microservices architectures enable teams to scale individual components independently, while event-driven designs allow systems to handle variable loads efficiently. Successful implementations leverage content delivery networks (CDNs) for static assets, implement circuit breakers to prevent cascade failures, and use message queues to decouple components. These patterns must be applied judiciously based on specific scaling requirements and constraints.</p>
      
      <h2>Consistency and Consensus Algorithms</h2>
      <p>Maintaining data consistency across distributed systems presents unique challenges that cannot be solved through traditional database transactions alone. Consensus algorithms like Raft and Paxos enable distributed nodes to agree on shared state despite network issues and node failures. Different consistency models—from strong consistency to eventual consistency—offer varying trade-offs between performance, availability, and data accuracy. Architects must carefully choose consistency guarantees based on business requirements, understanding that stronger consistency often comes at the cost of system availability and performance.</p>
      
      <h2>Operational Excellence in Distributed Systems</h2>
      <p>Operating distributed systems at scale requires sophisticated observability, monitoring, and debugging capabilities. Distributed tracing helps identify bottlenecks and failures across service boundaries, while centralized logging aggregates data from multiple sources for analysis. Chaos engineering practices deliberately introduce failures to test system resilience and identify weaknesses before they impact users. Organizations must also establish clear service level objectives (SLOs), implement automated deployment pipelines with gradual rollouts, and maintain comprehensive documentation to support teams operating these complex systems effectively.</p>
    `,
    'infrastructure-automation-orchestration': `
      <h2>The Infrastructure as Code Revolution</h2>
      <p>Infrastructure automation has transformed how organizations provision, configure, and manage their IT resources. Infrastructure as Code (IaC) treats infrastructure definitions as software artifacts—version controlled, tested, and deployed through automated pipelines. This approach eliminates manual configuration errors, enables consistent environments across development and production, and dramatically reduces the time required to provision new resources. Leading organizations use IaC tools like Terraform, CloudFormation, and Ansible to manage infrastructure at scale while maintaining audit trails and enabling rapid disaster recovery.</p>
      
      <h2>Orchestration Platforms and Patterns</h2>
      <p>Container orchestration platforms like Kubernetes have become the de facto standard for managing distributed applications. These platforms handle service discovery, load balancing, auto-scaling, and self-healing, allowing developers to focus on application logic rather than infrastructure management. Effective orchestration requires understanding of deployment strategies (blue-green, canary, rolling updates), resource management, and networking concepts. Organizations must also implement proper security controls including pod security policies, network policies, and secrets management to protect workloads running in orchestrated environments.</p>
      
      <h2>CI/CD Pipeline Integration</h2>
      <p>Modern infrastructure automation is tightly integrated with continuous integration and continuous deployment (CI/CD) pipelines. Automated testing of infrastructure code, including security scanning and policy validation, occurs before changes reach production. GitOps practices use Git repositories as the source of truth for infrastructure state, enabling declarative infrastructure management and automated drift detection. This integration enables teams to deploy infrastructure changes with the same rigor and confidence as application code, reducing errors and accelerating delivery while maintaining security and compliance.</p>
      
      <h2>Governance and Policy Management</h2>
      <p>As infrastructure automation scales across organizations, governance becomes critical to maintain standards, control costs, and ensure security. Policy-as-code frameworks enable teams to define, test, and enforce organizational policies automatically. This includes tagging standards, resource constraints, security baselines, and compliance requirements. Effective governance balances control with developer autonomy, using guardrails rather than gates to enable teams to move quickly while preventing costly mistakes. Organizations must also implement cost management practices, resource quotas, and approval workflows appropriate to their risk tolerance and regulatory requirements.</p>
    `,
    'regulatory-compliance-data-management': `
      <h2>The Compliance Imperative</h2>
      <p>Data protection regulations like GDPR, CCPA, HIPAA, and industry-specific requirements have fundamentally changed how organizations must approach data management. Non-compliance carries severe financial penalties, reputational damage, and potential criminal liability. Modern data management strategies must embed privacy and compliance requirements from the outset rather than treating them as afterthoughts. This requires understanding regulatory obligations, implementing technical controls, establishing governance processes, and maintaining detailed documentation of data handling practices.</p>
      
      <h2>Data Governance Frameworks</h2>
      <p>Effective compliance requires comprehensive data governance frameworks that define roles, responsibilities, and processes for managing data throughout its lifecycle. This includes data classification schemes, retention policies, access controls, and data quality standards. Organizations must implement data discovery tools to identify and catalog sensitive information, establish clear ownership and accountability, and create processes for responding to data subject requests. Successful governance frameworks balance regulatory requirements with business needs, enabling organizations to leverage data while protecting individual privacy rights.</p>
      
      <h2>Technical Implementation Strategies</h2>
      <p>Implementing compliance requirements demands robust technical controls including encryption at rest and in transit, anonymization and pseudonymization techniques, audit logging, and access management. Data loss prevention (DLP) tools help prevent unauthorized data exfiltration, while data masking protects sensitive information in non-production environments. Organizations must also implement secure deletion capabilities, consent management systems, and mechanisms for data portability. These technical controls must be regularly tested, monitored, and updated to address evolving threats and regulatory requirements.</p>
      
      <h2>Continuous Compliance and Adaptation</h2>
      <p>Regulatory compliance is not a one-time project but an ongoing operational requirement. Organizations must establish monitoring programs to detect compliance violations, conduct regular audits and assessments, and maintain up-to-date documentation of data processing activities. Training programs ensure that employees understand their responsibilities regarding data protection. As regulations evolve and new requirements emerge, organizations must adapt their practices accordingly. By building a culture of privacy and compliance, integrating requirements into development processes, and leveraging automation where possible, organizations can achieve sustainable compliance while maintaining business agility.</p>
    `,
    'remote-work-technology-evolution': `
      <h2>The Remote Work Revolution</h2>
      <p>The rapid shift to remote work has accelerated technology adoption and fundamentally changed how organizations operate. What began as an emergency response has evolved into a permanent transformation of workplace culture and technology infrastructure. Organizations have invested heavily in collaboration platforms, security solutions, and employee experience tools to support distributed teams. This evolution has revealed both opportunities and challenges, from increased flexibility and talent access to concerns about security, productivity, and organizational culture.</p>
      
      <h2>Collaboration Technology Stack</h2>
      <p>Modern remote work relies on an integrated stack of collaboration technologies including video conferencing, team messaging, document collaboration, project management, and virtual whiteboarding tools. Leading organizations have moved beyond simple tool adoption to create cohesive digital workplaces that enable seamless collaboration across time zones and locations. This includes establishing communication norms, creating virtual team spaces, and implementing asynchronous collaboration practices that respect different working styles and schedules. The most effective technology stacks balance feature richness with simplicity and user adoption.</p>
      
      <h2>Security and Access Management</h2>
      <p>Remote work has expanded the traditional security perimeter to include home networks, personal devices, and cloud services. Organizations have responded by implementing zero-trust security models, deploying endpoint protection, and establishing secure access service edge (SASE) architectures. Virtual private networks (VPNs), multi-factor authentication, and endpoint detection and response (EDR) tools have become essential components of remote work security. Organizations must also address data governance challenges, ensure compliance with regulations across jurisdictions, and provide security awareness training to remote workers who may face new threats.</p>
      
      <h2>The Future of Distributed Work</h2>
      <p>As remote work matures, organizations are exploring hybrid models that combine remote flexibility with in-person collaboration. Emerging technologies like virtual reality collaboration spaces, AI-powered productivity tools, and advanced analytics for measuring team health promise to further transform distributed work. Organizations must continue investing in technology infrastructure while also addressing human factors including employee wellbeing, career development, and organizational culture. Success in the future of work will require balancing technological capability with human-centered design, creating work environments that enable productivity, innovation, and employee satisfaction regardless of physical location.</p>
    `
  };
  
  return contentMap[slug] || `
    <h2>Introduction</h2>
    <p>This article explores the key aspects of ${title}, providing insights and practical guidance for professionals in the field. As technology continues to evolve, understanding these concepts becomes increasingly important for organizational success.</p>
    
    <h2>Core Concepts</h2>
    <p>The fundamental principles underlying ${title} form the foundation for effective implementation. Organizations must grasp these core concepts to make informed decisions and develop robust strategies that align with business objectives and industry best practices.</p>
    
    <h2>Implementation Strategies</h2>
    <p>Successful implementation requires careful planning, stakeholder alignment, and phased execution. This section covers proven strategies and methodologies that organizations can adapt to their specific contexts, ensuring smooth deployment and sustainable outcomes.</p>
    
    <h2>Future Perspectives</h2>
    <p>Looking ahead, emerging trends and technologies will continue to shape this domain. Organizations that stay informed and adaptable will be best positioned to leverage new opportunities and navigate challenges in an ever-changing landscape.</p>
  `;
}

const NEW_ARTICLES = [
  {
    title: "Government Digital Services Modernization",
    slug: "government-digital-services-modernization",
    created_at: "2026-02-15T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  },
  {
    title: "Enterprise Cloud Infrastructure Strategy",
    slug: "enterprise-cloud-infrastructure-strategy",
    created_at: "2026-02-20T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  },
  {
    title: "Banking Changes - Curriculum Innovation in Tech Organizations",
    slug: "banking-changes-curriculum-innovation-tech",
    created_at: "2026-03-05T10:00:00Z",
    category: "Technology",
    author_name: "Shahida Iqbal",
    author_email: "shahida.iqbal@example.com",
    author_id: SHAHIDA_IQBAL_ID
  },
  {
    title: "Legacy System Modernization Roadmap",
    slug: "legacy-system-modernization-roadmap",
    created_at: "2026-03-10T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  },
  {
    title: "Machine Learning Applications in Enterprise",
    slug: "machine-learning-applications-enterprise",
    created_at: "2026-03-15T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  },
  {
    title: "Advanced Cybersecurity Defense Mechanisms",
    slug: "advanced-cybersecurity-defense-mechanisms",
    created_at: "2026-03-20T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  },
  {
    title: "Distributed Systems Architecture Design",
    slug: "distributed-systems-architecture-design",
    created_at: "2026-04-05T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  },
  {
    title: "Infrastructure Automation and Orchestration",
    slug: "infrastructure-automation-orchestration",
    created_at: "2026-04-12T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  },
  {
    title: "Regulatory Compliance in Data Management",
    slug: "regulatory-compliance-data-management",
    created_at: "2026-04-18T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  },
  {
    title: "Remote Work Technology Evolution",
    slug: "remote-work-technology-evolution",
    created_at: "2026-05-09T10:00:00Z",
    category: "Technology",
    author_name: "Admin",
    author_email: "admin@example.com",
    author_id: SYSTEM_ADMIN_ID
  }
];

export async function migrateArticles() {
  const results = {
    total: NEW_ARTICLES.length,
    inserted: 0,
    skipped: 0,
    errors: 0,
    details: []
  };

  try {
    // Fetch all existing articles to check for duplicates
    const { data: existingArticles, error: fetchError } = await supabase
      .from('articles')
      .select('slug');

    if (fetchError) {
      throw new Error(`Failed to fetch existing articles: ${fetchError.message}`);
    }

    const existingSlugs = new Set(existingArticles.map(article => article.slug));

    // Process each new article
    for (const article of NEW_ARTICLES) {
      try {
        // Check if article already exists
        if (existingSlugs.has(article.slug)) {
          results.skipped++;
          results.details.push({
            title: article.title,
            slug: article.slug,
            status: 'skipped',
            reason: 'Article with this slug already exists'
          });
          console.log(`⏭️  Skipped: ${article.title} (slug already exists)`);
          continue;
        }

        // Prepare article data
        const articleData = {
          title: article.title,
          slug: article.slug,
          content: generateContent(article.title, article.slug),
          excerpt: generateExcerpt(article.title),
          category: article.category,
          author_id: article.author_id,
          author_name: article.author_name,
          author_email: article.author_email,
          featured_image: null,
          pdf_url: null,
          published: true,
          views: 0,
          created_at: article.created_at,
          updated_at: article.created_at
        };

        // Insert article
        const { error: insertError } = await supabase
          .from('articles')
          .insert([articleData]);

        if (insertError) {
          throw new Error(`Insert failed: ${insertError.message}`);
        }

        results.inserted++;
        results.details.push({
          title: article.title,
          slug: article.slug,
          status: 'inserted',
          reason: 'Successfully inserted'
        });
        console.log(`✅ Inserted: ${article.title}`);

      } catch (articleError) {
        results.errors++;
        results.details.push({
          title: article.title,
          slug: article.slug,
          status: 'error',
          reason: articleError.message
        });
        console.error(`❌ Error inserting ${article.title}:`, articleError.message);
      }
    }

    return results;

  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
}

export function getMigrationSummary(results) {
  return {
    success: results.errors === 0,
    message: `Migration completed: ${results.inserted} inserted, ${results.skipped} skipped, ${results.errors} errors`,
    ...results
  };
}