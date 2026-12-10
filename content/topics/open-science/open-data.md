---
title: "Open data and research data management"
summary: "Sharing data so that others can check and reuse it, in line with the FAIR principles. Here you find the basics, the infrastructure in Lübeck and Schleswig-Holstein, and whom to ask."
order: 20
---

## Why share research data?

Research data are the foundation of every published result. Only when the data and code behind a finding are available can others check it, reproduce it and build on it, and well-documented data can answer questions their creators never thought of. Funders now expect this: the DFG asks applicants to plan and describe how they will handle their research data, and Horizon Europe makes research data management mandatory under the principle "as open as possible, as closed as necessary". The DFG Code of Conduct also asks that the data underlying published results are generally archived for ten years.

In our campus survey, respondents named time and information as what they need most to share more data (n = 134). We cannot give you more time, but this page is meant to help with the information.

## What does FAIR mean?

FAIR data are **Findable, Accessible, Interoperable and Reusable**:

- **Findable:** the data have a persistent identifier such as a DOI and rich metadata, and are listed in a searchable repository or catalogue.
- **Accessible:** it is clear how the data can be retrieved, who may access them and under which conditions. The metadata remain available even when the data themselves cannot be released.
- **Interoperable:** data and metadata use common formats, vocabularies and standards, so that they can be combined with other data.
- **Reusable:** the data come with a clear licence, a description of how they were generated and processed, and enough documentation for someone else to work with them.

FAIR does not mean open. Patient and genomic data can be FAIR without being public: they are described in a public catalogue and released under controlled access to researchers with an approved project.

## Research data management in practice

Good data management starts before the first measurement and follows the data through the whole project:

- **Plan:** Write a data management plan (DMP) at the start of a project. It describes which data you will generate, how you will document and store them, and what happens to them after the project. Many funders require one, and tools such as RDMO and the DFG checklist help you write it.
- **Organise and document:** Use consistent folder structures and file names, keep raw data unchanged, and record in a README or metadata file how the data were generated and processed. Keep your analysis code under version control, for example with Git.
- **Store and back up:** Keep data on managed university or institute storage with regular backups, not on laptops or USB sticks.
- **Share and publish:** Deposit data in a suitable repository, preferably a discipline-specific one, with a persistent identifier and a licence such as CC BY or CC0. Cite the data set and the code in your paper.
- **Archive:** Keep the data underlying published results for at least ten years.

## Sensitive data in medical research

Much of the research in Lübeck works with personal and health data. These data fall under the GDPR, and what may be shared depends on the consent participants have given. Plan for sharing from the start: address data sharing and reuse in consent forms and ethics applications, pseudonymise or anonymise data where possible, and involve data protection early. For human omics data, the German Human Genome-Phenome Archive (GHGA), part of the National Research Data Infrastructure (NFDI), offers a national archive with controlled access that is federated with the European Genome-phenome Archive (EGA).

## Data management on the OMICS cluster: iRODS

The OMICS compute cluster of the University of Lübeck runs iRODS servers for research data management. iRODS (Integrated Rule-Oriented Data System) is open-source data management software. It keeps data and descriptive metadata together, so that data sets can be found by their properties rather than by their location on a disk. Rules can automate routine tasks such as replication, checksums or access rights, and fine-grained permissions make it possible to share data within a project or with collaborators. This makes iRODS well suited to the large and growing data sets from sequencing, proteomics and imaging. If you work with omics data and would like to use the iRODS infrastructure, please get in touch (see below).

## FDM.SH: research data management in Schleswig-Holstein

The University of Lübeck is part of FDM.SH, the state initiative for research data management in Schleswig-Holstein. In FDM.SH, the universities and research institutions of the state, including the UKSH and TH Lübeck, pool their expertise and build shared structures for research data management. The initiative is supported by the state's Digitalisation Programme 4.0. It organises regular community meetings, the virtual lecture series "DatenHorizonte" and a newsletter. Researchers from member institutions who would like to join the community meetings can contact the FDM.SH office at info@fdm-sh.de.

## Whom to ask

- **Research data officer of the University of Lübeck:** Prof. Hauke Busch ([hauke.busch@uni-luebeck.de](mailto:hauke.busch@uni-luebeck.de)), for questions on research data management, data management plans and the iRODS infrastructure of the OMICS cluster.
- **FDM.SH:** [info@fdm-sh.de](mailto:info@fdm-sh.de), for exchange and events across Schleswig-Holstein.

## + Further information

- [The FAIR Guiding Principles (Wilkinson et al., 2016)](https://doi.org/10.1038/sdata.2016.18)
- [forschungsdaten.info](https://forschungsdaten.info) – introduction to research data management (German, selected pages in English)
- [DFG: Handling of research data](https://www.dfg.de/en/basics-topics/basics-and-principles-of-funding/research-data) – requirements, checklist for proposals and subject-specific recommendations
- [DFG Code of Conduct, Guideline 17: Archiving](https://wissenschaftliche-integritaet.de/en/code-of-conduct/archiving/)
- [OpenAIRE: Research data management in Horizon Europe](https://www.openaire.eu/how-to-comply-with-horizon-europe-mandate-for-rdm)
- [FDM.SH – state initiative for research data management in Schleswig-Holstein](https://fdm-sh.de/en/)

## + Tools and infrastructure

- [RDMO – Research Data Management Organiser](https://rdmo.org) – tool for writing data management plans
- [iRODS](https://irods.org) – open-source data management software
- [NFDI – National Research Data Infrastructure](https://www.nfdi.de)
- [GHGA – German Human Genome-Phenome Archive](https://www.ghga.de)

## + Finding a repository

- [re3data.org](https://www.re3data.org) – registry of research data repositories across all disciplines
- [Zenodo](https://zenodo.org) – general-purpose repository for data, code and other research outputs
- Omics data: [GEO](https://www.ncbi.nlm.nih.gov/geo/), [ENA](https://www.ebi.ac.uk/ena/browser/), [PRIDE](https://www.ebi.ac.uk/pride/), and for human data with controlled access [EGA](https://ega-archive.org) and [GHGA](https://www.ghga.de)

