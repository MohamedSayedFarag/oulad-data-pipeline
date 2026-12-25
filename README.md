# Learning analytics pipeline

**SQL Server · SSIS · Power BI**

Trace seven Open University datasets through staging, validation and reporting.

## [Explore the live dashboard](https://mohamedsayedfarag.github.io/oulad-data-pipeline/)

This browser adaptation of the five Power BI pages covers 32,593 enrollments across 22 module presentations. Select a module and presentation to compare outcomes, demographics, assessment scores, learning activity and retention. The web version recalculates metrics from the original CSV files independently of the Power BI model. Expand the methodology section for definitions.

To regenerate the public aggregates, run **node aggregate.mjs path/to/OULAD** with Node.js 22 or later, then serve this folder over local HTTP. Only the grouped results in **summary.json** are loaded by the dashboard.

## From source files to reports

**OULAD CSVs → staging tables → SSIS transformations → validated tables and rejected rows → Power BI**

1. Download the [Open University Learning Analytics Dataset](https://analyse.kmi.open.ac.uk/open_dataset) and extract the seven CSV files into C:\OULAD\data.
2. Run [schema.sql](schema.sql) on a fresh SQL Server instance to create UniversityPerformanceDB.
3. Open the solution in Visual Studio with Integration Services Projects. Review the flat files and the OLE DB connection in [OULAD_ETL.dtsx](Data%20Management%20Project/OULAD_ETL.dtsx). Adjust the local SQLEXPRESS server, provider and file paths to your machine.
4. Execute the package once and compare row counts in the staging, destination and rejection tables. Inspect rejected records before drawing conclusions about student outcomes.

## Report design

The [Power BI definitions](powerbi/definition) preserve the layouts and visual configurations for Overview, Student Demographics, Academic Performance, Learning Engagement and Registration & Retention. They are reference files only. The semantic model, binary report, images and raw student records are excluded.

Data credit to Kuzilek, Hlosta and Zdrahal, [Open University Learning Analytics dataset](https://doi.org/10.1038/sdata.2017.171).
