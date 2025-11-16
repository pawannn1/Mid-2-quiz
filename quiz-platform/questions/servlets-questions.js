const servletsQuestions = [
    {
        question: "Servlet technology is used to create:",
        options: [
            "Desktop applications",
            "Mobile applications",
            "Web applications",
            "Embedded systems"
        ],
        correct: "c"
    },
    {
        question: "Which interface is the core of the Servlet API and must be implemented by all servlets?",
        options: [
            "GenericServlet",
            "HttpServlet",
            "Servlet",
            "HttpServletRequest"
        ],
        correct: "c"
    },
    {
        question: "What was the predecessor to Servlets that started a new process for each request?",
        options: [
            "ASP.NET",
            "PHP",
            "CGI (Common Gateway Interface)",
            "JSP"
        ],
        correct: "c"
    },
    {
        question: "A key advantage of Servlets over CGI is:",
        options: [
            "Servlets are platform dependent.",
            "Servlets use processes for each request.",
            "Servlets use threads for each request, which are lighter than processes.",
            "Servlets are written in C++."
        ],
        correct: "c"
    },
    {
        question: "In which package are the primary Servlet classes and interfaces located?",
        options: [
            "java.servlet",
            "javax.servlet",
            "java.http",
            "javax.http"
        ],
        correct: "b"
    },
    {
        question: "The javax.servlet.http package provides support for which protocol?",
        options: [
            "FTP",
            "HTTP",
            "SMTP",
            "TCP"
        ],
        correct: "b"
    },
    {
        question: "What is the correct order of the Servlet Life Cycle?",
        options: [
            "init(), service(), destroy()",
            "service(), init(), destroy()",
            "destroy(), init(), service()",
            "init(), destroy(), service()"
        ],
        correct: "a"
    },
    {
        question: "Which life cycle method is called only once when the servlet is first loaded?",
        options: [
            "service()",
            "init()",
            "doGet()",
            "destroy()"
        ],
        correct: "b"
    },
    {
        question: "Which method is called for each client request?",
        options: [
            "init()",
            "service()",
            "destroy()",
            "doPost()"
        ],
        correct: "b"
    },
    {
        question: "Which method is called only once to clean up resources before a servlet is taken out of service?",
        options: [
            "init()",
            "service()",
            "destroy()",
            "finalize()"
        ],
        correct: "c"
    },
    {
        question: "The HttpServlet class extends which class?",
        options: [
            "Servlet",
            "GenericServlet",
            "Object",
            "HttpService"
        ],
        correct: "b"
    },
    {
        question: "Which method in HttpServlet is called to handle HTTP GET requests?",
        options: [
            "doGet()",
            "doPost()",
            "doHead()",
            "serviceGet()"
        ],
        correct: "a"
    },
    {
        question: "Which method in HttpServlet is called to handle HTTP POST requests?",
        options: [
            "doGet()",
            "doPost()",
            "doHead()",
            "servicePost()"
        ],
        correct: "b"
    },
    {
        question: "In the MVC pattern, a Servlet typically acts as the:",
        options: [
            "Model",
            "View",
            "Controller",
            "Database"
        ],
        correct: "c"
    },
    {
        question: "Which file is the Deployment Descriptor for a Java web application?",
        options: [
            "web.xml",
            "deployment.xml",
            "servlet.xml",
            "context.xml"
        ],
        correct: "a"
    },
    {
        question: "In web.xml, which tag is used to map a servlet to a URL pattern?",
        options: [
            "<servlet-mapping>",
            "<url-pattern>",
            "<servlet-url>",
            "<mapping>"
        ],
        correct: "a"
    },
    {
        question: "Which tag in web.xml is used to define initialization parameters for a specific servlet?",
        options: [
            "<context-param>",
            "<init-param>",
            "<servlet-param>",
            "<param>"
        ],
        correct: "b"
    },
    {
        question: "The ServletConfig object is used to get configuration information for:",
        options: [
            "The entire web application",
            "A specific servlet only",
            "The JSP page",
            "The server"
        ],
        correct: "b"
    },
    {
        question: "Which method of ServletConfig returns the value of an initialization parameter?",
        options: [
            "getInitParameter()",
            "getParameter()",
            "getInitParam()",
            "getServletParameter()"
        ],
        correct: "a"
    },
    {
        question: "The ServletContext object is used to get configuration information for:",
        options: [
            "The entire web application",
            "A specific servlet only",
            "The client's browser",
            "The server's file system"
        ],
        correct: "a"
    },
    {
        question: "Which method is used to get the ServletContext object?",
        options: [
            "getServletContext()",
            "getContext()",
            "getApplication()",
            "getServletConfig().getContext()"
        ],
        correct: "a"
    },
    {
        question: "Which scope should be used to share an attribute across all users and servlets in an application?",
        options: [
            "Request Scope",
            "Session Scope",
            "Application Scope",
            "Page Scope"
        ],
        correct: "c"
    },
    {
        question: "Which interface is used to forward a request to another resource (like a servlet or JSP)?",
        options: [
            "RequestForward",
            "RequestDispatcher",
            "ResourceForward",
            "ServletRedirect"
        ],
        correct: "b"
    },
    {
        question: "The forward(ServletRequest, ServletResponse) method of RequestDispatcher:",
        options: [
            "Sends a redirect response to the client.",
            "Sends the request and response objects to another resource on the server.",
            "Includes the output of another resource in the current response.",
            "Stops the execution of the current servlet."
        ],
        correct: "b"
    },
    {
        question: "The include(ServletRequest, ServletResponse) method of RequestDispatcher:",
        options: [
            "Sends a redirect response to the client.",
            "Sends the request and response objects to another resource on the server.",
            "Includes the output of another resource in the current response.",
            "Forwards the request to the client."
        ],
        correct: "c"
    },
    {
        question: "Which method of HttpServletResponse is used to redirect a request to a different URL?",
        options: [
            "redirect()",
            "sendRedirect()",
            "forward()",
            "dispatchRedirect()"
        ],
        correct: "b"
    },
    {
        question: "The main difference between forward() and sendRedirect() is:",
        options: [
            "forward() works on the client side, sendRedirect() works on the server side.",
            "forward() works on the server side, sendRedirect() works on the client side.",
            "Both work exactly the same way.",
            "forward() is faster because it doesn't use the browser."
        ],
        correct: "b"
    },
    {
        question: "A Filter in Servlet is used to:",
        options: [
            "Connect to a database.",
            "Perform preprocessing and postprocessing of a request.",
            "Create a new servlet.",
            "Generate HTML content."
        ],
        correct: "b"
    },
    {
        question: "Which interface must a Filter class implement?",
        options: [
            "Servlet",
            "Filter",
            "HttpFilter",
            "RequestFilter"
        ],
        correct: "b"
    },
    {
        question: "Which method of the Filter interface is called for every request?",
        options: [
            "init()",
            "doFilter()",
            "service()",
            "process()"
        ],
        correct: "b"
    },
    {
        question: "The FilterChain object is used to:",
        options: [
            "Configure the filter.",
            "Invoke the next filter or resource in the chain.",
            "Destroy the filter.",
            "Log filter activity."
        ],
        correct: "b"
    },
    {
        question: "Session Tracking is used to:",
        options: [
            "Improve database performance.",
            "Maintain state (data) of a user across multiple requests.",
            "Track errors in the application.",
            "Cache web pages."
        ],
        correct: "b"
    },
    {
        question: "Which of the following is NOT a session tracking technique?",
        options: [
            "Cookies",
            "URL Rewriting",
            "Hidden Form Fields",
            "JDBC Drivers"
        ],
        correct: "d"
    },
    {
        question: "A Cookie is a small piece of information that is:",
        options: [
            "Stored only on the server.",
            "Persisted between multiple client requests.",
            "Used to store large binary data.",
            "Always encrypted."
        ],
        correct: "b"
    },
    {
        question: "Which class is used to create a Cookie?",
        options: [
            "javax.servlet.Cookie",
            "javax.servlet.http.Cookie",
            "java.util.Cookie",
            "java.net.Cookie"
        ],
        correct: "b"
    },
    {
        question: "Which method of HttpServletResponse is used to add a cookie to the response?",
        options: [
            "addCookie()",
            "setCookie()",
            "putCookie()",
            "appendCookie()"
        ],
        correct: "a"
    },
    {
        question: "Which method of HttpServletRequest is used to get all cookies sent by the browser?",
        options: [
            "getCookies()",
            "getCookie()",
            "fetchCookies()",
            "readCookies()"
        ],
        correct: "a"
    },
    {
        question: "To delete a cookie, you can set its maximum age to:",
        options: [
            "-1",
            "0",
            "1",
            "1000"
        ],
        correct: "b"
    },
    {
        question: "The HttpSession object is used to:",
        options: [
            "Store user-specific data for the duration of multiple requests.",
            "Connect to the database.",
            "Configure the servlet context.",
            "Send emails."
        ],
        correct: "a"
    },
    {
        question: "Which method of HttpServletRequest is used to get the current session, creating one if it doesn't exist?",
        options: [
            "getSession(true)",
            "getSession()",
            "getSession(false)",
            "Both a and b"
        ],
        correct: "d"
    },
    {
        question: "Which method is used to store an object in the session?",
        options: [
            "setAttribute()",
            "putAttribute()",
            "setValue()",
            "storeAttribute()"
        ],
        correct: "a"
    },
    {
        question: "Which method is used to retrieve an object from the session?",
        options: [
            "getAttribute()",
            "fetchAttribute()",
            "getValue()",
            "retrieveAttribute()"
        ],
        correct: "a"
    },
    {
        question: "Which method is used to invalidate (log out) a session?",
        options: [
            "invalidate()",
            "destroy()",
            "logout()",
            "endSession()"
        ],
        correct: "a"
    },
    {
        question: "In Hidden Form Field session tracking, information is stored in:",
        options: [
            "The browser's cache.",
            "An invisible text field within an HTML form.",
            "The database.",
            "The URL."
        ],
        correct: "b"
    },
    {
        question: "In URL Rewriting, the session ID is:",
        options: [
            "Stored in a cookie.",
            "Appended to the URL.",
            "Stored in a hidden field.",
            "Sent in an email."
        ],
        correct: "b"
    },
    {
        question: "Which listener interface is notified when a session is created or destroyed?",
        options: [
            "ServletContextListener",
            "HttpSessionListener",
            "ServletRequestListener",
            "HttpSessionAttributeListener"
        ],
        correct: "b"
    },
    {
        question: "Which listener interface is notified when the web application is deployed or undeployed?",
        options: [
            "ServletContextListener",
            "HttpSessionListener",
            "ServletRequestListener",
            "HttpSessionAttributeListener"
        ],
        correct: "a"
    }
];