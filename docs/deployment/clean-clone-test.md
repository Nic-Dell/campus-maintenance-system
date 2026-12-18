# Clean-clone test record



**Status:** Testing completed

|Field|Record|
|-|-|
|Project tested|UniFix — Campus Maintenance System|
|Tested by (group)|CampusCare|
|Machine / OS|Windows 11, Version 25H2|
|Date|December 18, 2026|
|Reached a running server?|Yes — application successfully ran locally at http://localhost:3000|
|Questions asked of the authors|None|
|README lines changed as a result|None. No README changes were made during testing.|
|Tester signature / scan|CampusCare — see attached signature|

### Tester Signature

![CampusCare tester signature](clean-clone-test-signature.webp)

**Test Results**

* Repository successfully cloned.
* Dependencies successfully installed.
* Environment configuration completed.
* Database successfully initialized.
* Application successfully started locally.
* Automated tests passed: 27/27.
* Student/faculty registration successful.
* Student login successful.
* Maintenance request submission successful.
* Technician assignment and request viewing successful.
* Technician status update to In Progress successful.
* Requester could view the updated status.
* Administrator could view maintenance requests and their details.
* Protected route correctly redirected to the login page after logout.


**Feedback**

**What Worked Well**

* The README provides installation, environment configuration, database setup, and application startup instructions.
* The application successfully ran locally after setup.
* Student/faculty registration and login worked successfully.
* Maintenance requests could be submitted and assigned to technicians.
* Technicians could view assigned requests and update their status.
* Requesters could view updated request statuses.
* Administrators could access and review maintenance requests.
* Automated tests completed successfully, with 27 out of 27 tests passing.

**Issue Encountered**

* During the initial application startup, a foreign-key constraint error occurred.

**Suggested Improvements**

* Consider adding troubleshooting instructions for common database initialization and foreign-key constraint errors.

