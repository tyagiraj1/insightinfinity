export type Project = {
  title: string;
  description: string;
  techStack: string[];
  category: "Analytics" | "AI" | "Data Engineering" | "Data Masking";
  icon: string;
  githubUrl: string;
  impact: string;
};

export const projects: Project[] = [
  {
    title: "Healthcare KPI Dashboard",
    description:
      "Executive-level Power BI dashboard tracking patient outcomes, bed occupancy, and departmental efficiency across 5 hospitals.",
    techStack: ["Power BI", "SQL Server", "DAX", "Excel"],
    category: "Analytics",
    icon: "🏥",
    githubUrl: "https://github.com/tyagiraj1",
    impact: "Reduced monthly reporting time by 60%",
  },
  {
    title: "Patient Readmission Predictor",
    description:
      "ML model to predict 30-day hospital readmissions using historical EHR data, helping clinical teams intervene early.",
    techStack: ["Python", "Scikit-learn", "Pandas", "SQL"],
    category: "AI",
    icon: "🤖",
    githubUrl: "https://github.com/tyagiraj1",
    impact: "Achieved 82% prediction accuracy",
  },
  {
    title: "Claims Analytics Pipeline",
    description:
      "End-to-end ETL pipeline processing 2M+ insurance claims monthly with automated anomaly detection and reconciliation.",
    techStack: ["Python", "Airflow", "PostgreSQL", "dbt"],
    category: "Data Engineering",
    icon: "🛢",
    githubUrl: "https://github.com/tyagiraj1",
    impact: "Eliminated 95% of manual reconciliation effort",
  },
  {
    title: "PHI Data Masking Engine",
    description:
      "HIPAA-compliant data masking solution for Protected Health Information across 12 data sources in a healthcare data warehouse.",
    techStack: ["Python", "Presidio", "AWS Glue", "Spark"],
    category: "Data Masking",
    icon: "🔐",
    githubUrl: "https://github.com/tyagiraj1",
    impact: "100% HIPAA compliance — passed external audit",
  },
];