import { Course } from '../types';

export const riskManagementCourse: Course = {
  id: 'risk-mgmt-101',
  title: 'Risk Management Fundamentals',
  description: 'A comprehensive course on risk management principles, strategies, and best practices for identifying, assessing, and mitigating organizational risks.',
  category: 'risk-management',
  level: 'beginner',
  estimatedDuration: 240, // 4 hours
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
  chapters: [
    {
      id: 'chapter-1',
      courseId: 'risk-mgmt-101',
      title: 'Introduction to Risk Management',
      description: 'Understanding the fundamentals of risk management and its importance in modern organizations.',
      order: 1,
      estimatedDuration: 60,
      lessons: [
        {
          id: 'lesson-1-1',
          chapterId: 'chapter-1',
          title: 'What is Risk Management?',
          type: 'text',
          order: 1,
          duration: 15,
          content: `
            <h2>Understanding Risk Management</h2>
            <p>Risk management is the process of identifying, assessing, and controlling threats to an organization's capital and earnings. These risks stem from various sources including financial uncertainties, legal liabilities, technology issues, strategic management errors, accidents, and natural disasters.</p>

            <h3>Key Concepts</h3>
            <ul>
              <li><strong>Risk:</strong> The potential for loss or harm arising from uncertainty</li>
              <li><strong>Risk Assessment:</strong> The systematic process of evaluating potential risks</li>
              <li><strong>Risk Mitigation:</strong> Actions taken to reduce the likelihood or impact of risks</li>
              <li><strong>Risk Acceptance:</strong> Acknowledging risks that are acceptable given the potential rewards</li>
            </ul>

            <h3>Why is Risk Management Important?</h3>
            <p>Effective risk management helps organizations:</p>
            <ul>
              <li>Protect assets and resources</li>
              <li>Ensure business continuity</li>
              <li>Make informed decisions</li>
              <li>Comply with regulations</li>
              <li>Improve stakeholder confidence</li>
            </ul>
          `
        },
        {
          id: 'lesson-1-2',
          chapterId: 'chapter-1',
          title: 'Types of Organizational Risks',
          type: 'text',
          order: 2,
          duration: 20,
          content: `
            <h2>Categories of Risk</h2>

            <h3>1. Strategic Risks</h3>
            <p>Risks that affect the organization's ability to achieve its strategic objectives, including:</p>
            <ul>
              <li>Market changes and competition</li>
              <li>Technological disruption</li>
              <li>Reputation damage</li>
              <li>Mergers and acquisitions</li>
            </ul>

            <h3>2. Operational Risks</h3>
            <p>Risks arising from internal processes, people, and systems:</p>
            <ul>
              <li>Process failures</li>
              <li>Supply chain disruptions</li>
              <li>Human error</li>
              <li>Technology failures</li>
            </ul>

            <h3>3. Financial Risks</h3>
            <p>Risks related to financial operations and transactions:</p>
            <ul>
              <li>Credit risk</li>
              <li>Market risk</li>
              <li>Liquidity risk</li>
              <li>Currency fluctuations</li>
            </ul>

            <h3>4. Compliance Risks</h3>
            <p>Risks of non-compliance with laws, regulations, and standards:</p>
            <ul>
              <li>Legal violations</li>
              <li>Regulatory penalties</li>
              <li>Ethical breaches</li>
              <li>Data privacy violations</li>
            </ul>
          `
        },
        {
          id: 'lesson-1-3',
          chapterId: 'chapter-1',
          title: 'The Risk Management Framework',
          type: 'text',
          order: 3,
          duration: 25,
          content: `
            <h2>Risk Management Process</h2>
            <p>A systematic approach to managing organizational risks involves several key steps:</p>

            <h3>1. Risk Identification</h3>
            <p>Systematically identifying potential risks that could affect the organization:</p>
            <ul>
              <li>Brainstorming sessions</li>
              <li>SWOT analysis</li>
              <li>Historical data review</li>
              <li>Expert interviews</li>
            </ul>

            <h3>2. Risk Assessment</h3>
            <p>Evaluating identified risks based on:</p>
            <ul>
              <li><strong>Likelihood:</strong> Probability of occurrence</li>
              <li><strong>Impact:</strong> Potential consequences if the risk materializes</li>
              <li><strong>Risk Rating:</strong> Combined measure of likelihood and impact</li>
            </ul>

            <h3>3. Risk Response Planning</h3>
            <p>Developing strategies to address risks:</p>
            <ul>
              <li><strong>Avoid:</strong> Eliminate the risk by changing plans</li>
              <li><strong>Mitigate:</strong> Reduce the likelihood or impact</li>
              <li><strong>Transfer:</strong> Shift risk to a third party (e.g., insurance)</li>
              <li><strong>Accept:</strong> Acknowledge and monitor the risk</li>
            </ul>

            <h3>4. Risk Monitoring</h3>
            <p>Continuously tracking and reviewing risks:</p>
            <ul>
              <li>Regular risk assessments</li>
              <li>Key Risk Indicators (KRIs)</li>
              <li>Incident reporting</li>
              <li>Risk register updates</li>
            </ul>
          `
        }
      ]
    },
    {
      id: 'chapter-2',
      courseId: 'risk-mgmt-101',
      title: 'Risk Identification and Assessment',
      description: 'Learn techniques for identifying and assessing risks in your organization.',
      order: 2,
      estimatedDuration: 70,
      lessons: [
        {
          id: 'lesson-2-1',
          chapterId: 'chapter-2',
          title: 'Risk Identification Techniques',
          type: 'text',
          order: 1,
          duration: 20,
          content: `
            <h2>Methods for Identifying Risks</h2>

            <h3>1. Brainstorming</h3>
            <p>Gathering stakeholders to identify potential risks through collaborative discussion:</p>
            <ul>
              <li>Encourage open discussion</li>
              <li>Include diverse perspectives</li>
              <li>Document all identified risks</li>
              <li>Use facilitators to guide the session</li>
            </ul>

            <h3>2. Delphi Technique</h3>
            <p>A structured method using expert consensus:</p>
            <ul>
              <li>Anonymous expert input</li>
              <li>Multiple rounds of feedback</li>
              <li>Convergence toward consensus</li>
              <li>Reduces groupthink</li>
            </ul>

            <h3>3. SWOT Analysis</h3>
            <p>Analyzing Strengths, Weaknesses, Opportunities, and Threats:</p>
            <ul>
              <li>Internal analysis (Strengths & Weaknesses)</li>
              <li>External analysis (Opportunities & Threats)</li>
              <li>Identify risk areas from weaknesses and threats</li>
            </ul>

            <h3>4. Checklists</h3>
            <p>Using standardized lists based on historical data:</p>
            <ul>
              <li>Industry-specific risk lists</li>
              <li>Organizational historical risks</li>
              <li>Regulatory compliance checklists</li>
            </ul>

            <h3>5. Process Analysis</h3>
            <p>Examining business processes to identify risks:</p>
            <ul>
              <li>Process mapping</li>
              <li>Failure mode analysis</li>
              <li>Root cause analysis</li>
            </ul>
          `
        },
        {
          id: 'lesson-2-2',
          chapterId: 'chapter-2',
          title: 'Risk Assessment Methodologies',
          type: 'text',
          order: 2,
          duration: 25,
          content: `
            <h2>Assessing and Prioritizing Risks</h2>

            <h3>Qualitative Risk Assessment</h3>
            <p>Evaluating risks using descriptive scales:</p>
            <ul>
              <li><strong>Likelihood Scale:</strong> Rare, Unlikely, Possible, Likely, Almost Certain</li>
              <li><strong>Impact Scale:</strong> Insignificant, Minor, Moderate, Major, Catastrophic</li>
              <li><strong>Risk Matrix:</strong> Combining likelihood and impact to determine risk level</li>
            </ul>

            <h3>Risk Matrix Example</h3>
            <table border="1" style="border-collapse: collapse; margin: 20px 0;">
              <tr>
                <th>Likelihood / Impact</th>
                <th>Insignificant</th>
                <th>Minor</th>
                <th>Moderate</th>
                <th>Major</th>
                <th>Catastrophic</th>
              </tr>
              <tr>
                <td><strong>Almost Certain</strong></td>
                <td>Medium</td>
                <td>High</td>
                <td>High</td>
                <td>Extreme</td>
                <td>Extreme</td>
              </tr>
              <tr>
                <td><strong>Likely</strong></td>
                <td>Low</td>
                <td>Medium</td>
                <td>High</td>
                <td>High</td>
                <td>Extreme</td>
              </tr>
              <tr>
                <td><strong>Possible</strong></td>
                <td>Low</td>
                <td>Medium</td>
                <td>Medium</td>
                <td>High</td>
                <td>High</td>
              </tr>
              <tr>
                <td><strong>Unlikely</strong></td>
                <td>Low</td>
                <td>Low</td>
                <td>Medium</td>
                <td>Medium</td>
                <td>High</td>
              </tr>
              <tr>
                <td><strong>Rare</strong></td>
                <td>Low</td>
                <td>Low</td>
                <td>Low</td>
                <td>Medium</td>
                <td>Medium</td>
              </tr>
            </table>

            <h3>Quantitative Risk Assessment</h3>
            <p>Using numerical values to assess risks:</p>
            <ul>
              <li><strong>Expected Monetary Value (EMV):</strong> Probability × Impact</li>
              <li><strong>Monte Carlo Simulation:</strong> Statistical modeling of risk scenarios</li>
              <li><strong>Decision Tree Analysis:</strong> Mapping out decision paths and probabilities</li>
            </ul>

            <h3>Risk Prioritization</h3>
            <p>Ranking risks based on:</p>
            <ul>
              <li>Risk score (likelihood × impact)</li>
              <li>Strategic importance</li>
              <li>Urgency of response</li>
              <li>Available resources</li>
            </ul>
          `
        },
        {
          id: 'lesson-2-3',
          chapterId: 'chapter-2',
          title: 'Risk Assessment Quiz',
          type: 'quiz',
          order: 3,
          duration: 25,
          content: 'Test your understanding of risk identification and assessment.',
          quiz: {
            passingScore: 70,
            questions: [
              {
                id: 'q1',
                question: 'Which technique uses anonymous expert input over multiple rounds to identify risks?',
                options: ['Brainstorming', 'Delphi Technique', 'SWOT Analysis', 'Checklist Method'],
                correctAnswer: 1,
                explanation: 'The Delphi Technique uses anonymous expert input over multiple rounds to reach consensus while reducing groupthink.'
              },
              {
                id: 'q2',
                question: 'In a risk matrix, what determines the risk level?',
                options: ['Only the likelihood', 'Only the impact', 'The combination of likelihood and impact', 'The cost of mitigation'],
                correctAnswer: 2,
                explanation: 'Risk level is determined by combining both the likelihood of occurrence and the potential impact.'
              },
              {
                id: 'q3',
                question: 'What does EMV stand for in quantitative risk assessment?',
                options: ['Estimated Market Value', 'Expected Monetary Value', 'External Management Variable', 'Enterprise Mitigation Vector'],
                correctAnswer: 1,
                explanation: 'EMV stands for Expected Monetary Value, calculated as Probability × Impact.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'chapter-3',
      courseId: 'risk-mgmt-101',
      title: 'Risk Response and Mitigation',
      description: 'Developing effective strategies to respond to and mitigate identified risks.',
      order: 3,
      estimatedDuration: 60,
      lessons: [
        {
          id: 'lesson-3-1',
          chapterId: 'chapter-3',
          title: 'Risk Response Strategies',
          type: 'text',
          order: 1,
          duration: 20,
          content: `
            <h2>Choosing the Right Response Strategy</h2>

            <h3>1. Risk Avoidance</h3>
            <p>Eliminating the risk entirely by changing plans or processes:</p>
            <ul>
              <li><strong>When to use:</strong> High-impact risks that can be avoided</li>
              <li><strong>Example:</strong> Not entering a high-risk market</li>
              <li><strong>Considerations:</strong> May limit opportunities</li>
            </ul>

            <h3>2. Risk Mitigation</h3>
            <p>Reducing the likelihood or impact of risks:</p>
            <ul>
              <li><strong>When to use:</strong> Risks that cannot be avoided but can be reduced</li>
              <li><strong>Example:</strong> Implementing security controls to reduce cyber risk</li>
              <li><strong>Considerations:</strong> Cost vs. benefit analysis required</li>
            </ul>

            <h3>3. Risk Transfer</h3>
            <p>Shifting risk to a third party:</p>
            <ul>
              <li><strong>When to use:</strong> Risks that others can manage more efficiently</li>
              <li><strong>Example:</strong> Purchasing insurance, outsourcing</li>
              <li><strong>Considerations:</strong> Does not eliminate risk, only transfers it</li>
            </ul>

            <h3>4. Risk Acceptance</h3>
            <p>Acknowledging and monitoring risks without active intervention:</p>
            <ul>
              <li><strong>When to use:</strong> Low-priority risks or when mitigation costs exceed impact</li>
              <li><strong>Example:</strong> Accepting minor operational inefficiencies</li>
              <li><strong>Considerations:</strong> Requires ongoing monitoring</li>
            </ul>

            <h3>Decision Framework</h3>
            <p>Factors to consider when selecting a response strategy:</p>
            <ul>
              <li>Risk level (likelihood × impact)</li>
              <li>Cost of response vs. potential loss</li>
              <li>Organizational risk appetite</li>
              <li>Available resources</li>
              <li>Time constraints</li>
              <li>Regulatory requirements</li>
            </ul>
          `
        },
        {
          id: 'lesson-3-2',
          chapterId: 'chapter-3',
          title: 'Implementing Risk Controls',
          type: 'text',
          order: 2,
          duration: 20,
          content: `
            <h2>Types of Risk Controls</h2>

            <h3>Preventive Controls</h3>
            <p>Controls designed to prevent risks from occurring:</p>
            <ul>
              <li>Access controls and authentication</li>
              <li>Employee training and awareness</li>
              <li>Standard operating procedures</li>
              <li>Segregation of duties</li>
            </ul>

            <h3>Detective Controls</h3>
            <p>Controls that identify when risks have materialized:</p>
            <ul>
              <li>Monitoring and surveillance systems</li>
              <li>Regular audits and inspections</li>
              <li>Anomaly detection systems</li>
              <li>Reconciliation processes</li>
            </ul>

            <h3>Corrective Controls</h3>
            <p>Controls that address risks after they occur:</p>
            <ul>
              <li>Incident response plans</li>
              <li>Business continuity procedures</li>
              <li>Backup and recovery systems</li>
              <li>Remediation processes</li>
            </ul>

            <h3>Control Effectiveness</h3>
            <p>Evaluating whether controls are working:</p>
            <ul>
              <li>Regular testing and validation</li>
              <li>Key Control Indicators (KCIs)</li>
              <li>Control self-assessments</li>
              <li>Independent reviews</li>
            </ul>

            <h3>Layered Defense (Defense in Depth)</h3>
            <p>Implementing multiple layers of controls:</p>
            <ul>
              <li>No single point of failure</li>
              <li>Redundancy and backup systems</li>
              <li>Multiple control types (preventive, detective, corrective)</li>
              <li>Continuous improvement</li>
            </ul>
          `
        },
        {
          id: 'lesson-3-3',
          chapterId: 'chapter-3',
          title: 'Risk Mitigation Case Studies',
          type: 'text',
          order: 3,
          duration: 20,
          content: `
            <h2>Real-World Risk Mitigation Examples</h2>

            <h3>Case Study 1: Cybersecurity Risk</h3>
            <p><strong>Scenario:</strong> A financial services company faces increasing cyber threats.</p>
            <p><strong>Risk Assessment:</strong> High likelihood, catastrophic impact</p>
            <p><strong>Response Strategy:</strong> Mitigation + Transfer</p>
            <ul>
              <li>Implemented multi-factor authentication (Preventive)</li>
              <li>Deployed 24/7 security monitoring (Detective)</li>
              <li>Created incident response team (Corrective)</li>
              <li>Purchased cyber insurance (Transfer)</li>
              <li>Conducted regular security training (Preventive)</li>
            </ul>
            <p><strong>Outcome:</strong> 60% reduction in security incidents</p>

            <h3>Case Study 2: Supply Chain Disruption</h3>
            <p><strong>Scenario:</strong> A manufacturing company relies on a single supplier.</p>
            <p><strong>Risk Assessment:</strong> Moderate likelihood, major impact</p>
            <p><strong>Response Strategy:</strong> Mitigation + Acceptance</p>
            <ul>
              <li>Diversified supplier base (Avoidance/Mitigation)</li>
              <li>Increased inventory buffers (Mitigation)</li>
              <li>Developed alternative sourcing plans (Mitigation)</li>
              <li>Accepted some cost increases for redundancy (Acceptance)</li>
            </ul>
            <p><strong>Outcome:</strong> Business continuity maintained during supplier disruption</p>

            <h3>Case Study 3: Regulatory Compliance</h3>
            <p><strong>Scenario:</strong> New data privacy regulations introduced.</p>
            <p><strong>Risk Assessment:</strong> Almost certain likelihood, major impact</p>
            <p><strong>Response Strategy:</strong> Mitigation (mandatory)</p>
            <ul>
              <li>Conducted data inventory and mapping</li>
              <li>Implemented privacy controls and encryption</li>
              <li>Updated privacy policies and consent processes</li>
              <li>Trained staff on compliance requirements</li>
              <li>Appointed Data Protection Officer</li>
            </ul>
            <p><strong>Outcome:</strong> Full compliance achieved, avoided penalties</p>

            <h3>Key Takeaways</h3>
            <ul>
              <li>Combine multiple response strategies for comprehensive risk management</li>
              <li>Align response with risk level and organizational priorities</li>
              <li>Implement layered controls for critical risks</li>
              <li>Monitor effectiveness and adjust as needed</li>
              <li>Document decisions and rationale</li>
            </ul>
          `
        }
      ]
    },
    {
      id: 'chapter-4',
      courseId: 'risk-mgmt-101',
      title: 'Monitoring and Continuous Improvement',
      description: 'Establishing processes for ongoing risk monitoring and improving risk management practices.',
      order: 4,
      estimatedDuration: 50,
      lessons: [
        {
          id: 'lesson-4-1',
          chapterId: 'chapter-4',
          title: 'Risk Monitoring and Reporting',
          type: 'text',
          order: 1,
          duration: 20,
          content: `
            <h2>Continuous Risk Monitoring</h2>

            <h3>Key Risk Indicators (KRIs)</h3>
            <p>Metrics that provide early warning signals of increasing risk:</p>
            <ul>
              <li><strong>Leading indicators:</strong> Predict future risks (e.g., employee turnover rate)</li>
              <li><strong>Lagging indicators:</strong> Measure past events (e.g., incident count)</li>
              <li><strong>Characteristics of good KRIs:</strong>
                <ul>
                  <li>Measurable and quantifiable</li>
                  <li>Relevant to key risks</li>
                  <li>Timely and actionable</li>
                  <li>Easy to understand</li>
                </ul>
              </li>
            </ul>

            <h3>Risk Reporting</h3>
            <p>Communicating risk information to stakeholders:</p>
            <ul>
              <li><strong>Risk Dashboard:</strong> Visual representation of key risks and KRIs</li>
              <li><strong>Risk Register:</strong> Comprehensive list of identified risks and their status</li>
              <li><strong>Heat Maps:</strong> Visual risk prioritization</li>
              <li><strong>Executive Reports:</strong> High-level summaries for leadership</li>
            </ul>

            <h3>Reporting Frequency</h3>
            <ul>
              <li><strong>Real-time:</strong> Critical risks requiring immediate attention</li>
              <li><strong>Weekly/Monthly:</strong> Operational risk reviews</li>
              <li><strong>Quarterly:</strong> Strategic risk assessments</li>
              <li><strong>Annual:</strong> Comprehensive risk profile updates</li>
            </ul>

            <h3>Incident Management</h3>
            <p>Process for handling risk events when they occur:</p>
            <ul>
              <li>Incident identification and reporting</li>
              <li>Impact assessment</li>
              <li>Response activation</li>
              <li>Root cause analysis</li>
              <li>Lessons learned documentation</li>
            </ul>
          `
        },
        {
          id: 'lesson-4-2',
          chapterId: 'chapter-4',
          title: 'Risk Culture and Governance',
          type: 'text',
          order: 2,
          duration: 15,
          content: `
            <h2>Building a Risk-Aware Culture</h2>

            <h3>Risk Culture Elements</h3>
            <ul>
              <li><strong>Tone from the Top:</strong> Leadership commitment to risk management</li>
              <li><strong>Risk Awareness:</strong> Understanding of risks at all levels</li>
              <li><strong>Open Communication:</strong> Encouraging risk discussions</li>
              <li><strong>Accountability:</strong> Clear roles and responsibilities</li>
              <li><strong>Learning Organization:</strong> Continuous improvement mindset</li>
            </ul>

            <h3>Three Lines of Defense</h3>
            <p>Governance model for risk management:</p>
            <ul>
              <li><strong>First Line:</strong> Operational management owns and manages risks</li>
              <li><strong>Second Line:</strong> Risk management and compliance functions provide oversight</li>
              <li><strong>Third Line:</strong> Internal audit provides independent assurance</li>
            </ul>

            <h3>Board and Executive Oversight</h3>
            <ul>
              <li>Risk committee establishment</li>
              <li>Risk appetite definition</li>
              <li>Strategic risk review</li>
              <li>Resource allocation for risk management</li>
            </ul>

            <h3>Risk Appetite and Tolerance</h3>
            <p>Defining acceptable levels of risk:</p>
            <ul>
              <li><strong>Risk Appetite:</strong> Amount of risk organization is willing to accept</li>
              <li><strong>Risk Tolerance:</strong> Acceptable variation from risk appetite</li>
              <li><strong>Risk Limits:</strong> Maximum risk levels for specific categories</li>
            </ul>
          `
        },
        {
          id: 'lesson-4-3',
          chapterId: 'chapter-4',
          title: 'Final Assessment',
          type: 'quiz',
          order: 3,
          duration: 15,
          content: 'Comprehensive assessment of risk management knowledge.',
          quiz: {
            passingScore: 80,
            questions: [
              {
                id: 'q1',
                question: 'What is the primary purpose of Key Risk Indicators (KRIs)?',
                options: [
                  'To eliminate all organizational risks',
                  'To provide early warning signals of increasing risk',
                  'To calculate the financial value of risks',
                  'To replace the need for risk assessments'
                ],
                correctAnswer: 1,
                explanation: 'KRIs provide early warning signals that allow organizations to take proactive action before risks materialize.'
              },
              {
                id: 'q2',
                question: 'In the Three Lines of Defense model, who owns and manages risks?',
                options: [
                  'Internal audit',
                  'Risk management function',
                  'Operational management',
                  'External auditors'
                ],
                correctAnswer: 2,
                explanation: 'The first line of defense is operational management, who owns and manages risks in their day-to-day activities.'
              },
              {
                id: 'q3',
                question: 'What is the difference between risk appetite and risk tolerance?',
                options: [
                  'There is no difference, they are the same thing',
                  'Risk appetite is the amount of risk willing to accept; risk tolerance is acceptable variation',
                  'Risk tolerance is always higher than risk appetite',
                  'Risk appetite applies only to financial risks'
                ],
                correctAnswer: 1,
                explanation: 'Risk appetite is the broad amount of risk an organization is willing to accept, while risk tolerance defines the acceptable variation around that appetite.'
              },
              {
                id: 'q4',
                question: 'Which is an example of a detective control?',
                options: [
                  'Employee training program',
                  'Access control system',
                  'Security monitoring and alerts',
                  'Backup and recovery system'
                ],
                correctAnswer: 2,
                explanation: 'Detective controls identify when risks have materialized. Monitoring and alerts detect security incidents after they occur.'
              },
              {
                id: 'q5',
                question: 'What should be done after a risk incident occurs?',
                options: [
                  'Ignore it if the damage is minor',
                  'Blame the person responsible',
                  'Conduct root cause analysis and document lessons learned',
                  'Immediately implement the most expensive solution'
                ],
                correctAnswer: 2,
                explanation: 'Root cause analysis and lessons learned documentation help prevent similar incidents in the future and improve the risk management process.'
              }
            ]
          }
        }
      ]
    }
  ]
};

export const courses: Course[] = [riskManagementCourse];
