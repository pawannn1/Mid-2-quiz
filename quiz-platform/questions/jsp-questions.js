const jspQuestions = [
    {
        question: "What does JSP stand for?",
        options: [
            "Java Server Programming",
            "Java Service Page",
            "Java Server Pages",
            "Java Servlet Page"
        ],
        correct: "c"
    },
    {
        question: "A JSP page is translated into a:",
        options: [
            "Java Applet",
            "Java Servlet",
            "Java Bean",
            "HTML file"
        ],
        correct: "b"
    },
    {
        question: "Which of the following is an advantage of JSP over Servlets?",
        options: [
            "JSP runs faster.",
            "It is easier to separate presentation (HTML) from business logic (Java code).",
            "JSP does not require a web container.",
            "JSP is a lower-level API."
        ],
        correct: "b"
    },
    {
        question: "In the MVC pattern, a JSP page typically acts as the:",
        options: [
            "Model",
            "View",
            "Controller",
            "Database"
        ],
        correct: "b"
    },
    {
        question: "Which of the following is a JSP scripting element?",
        options: [
            "Directive",
            "Action",
            "Scriptlet",
            "Implicit Object"
        ],
        correct: "c"
    },
    {
        question: "The JSP page directive is defined using which tag?",
        options: [
            "<%@ page ... %>",
            "<%! ... %>",
            "<%= ... %>",
            "<% ... %>"
        ],
        correct: "a"
    },
    {
        question: "Which page directive attribute is used to import a Java package or class?",
        options: [
            "import",
            "extends",
            "contentType",
            "buffer"
        ],
        correct: "a"
    },
    {
        question: "Which page directive attribute defines the MIME type of the response?",
        options: [
            "import",
            "contentType",
            "language",
            "session"
        ],
        correct: "b"
    },
    {
        question: "Which page directive attribute is used to define an error page for the current JSP?",
        options: [
            "errorPage",
            "isErrorPage",
            "error",
            "exceptionPage"
        ],
        correct: "a"
    },
    {
        question: "Which page directive attribute, when set to 'true', indicates that the current JSP is an error page?",
        options: [
            "errorPage",
            "isErrorPage",
            "error",
            "exceptionPage"
        ],
        correct: "b"
    },
    {
        question: "The JSP include directive is defined using which tag?",
        options: [
            "<%@ include ... %>",
            "<jsp:include ... />",
            "<%= include ... %>",
            "<%! include ... %>"
        ],
        correct: "a"
    },
    {
        question: "The JSP include directive includes the content of another file:",
        options: [
            "At runtime",
            "During the translation (compilation) phase",
            "Only if the user is authenticated",
            "Dynamically based on a condition"
        ],
        correct: "b"
    },
    {
        question: "Which directive is used to declare a custom tag library in a JSP page?",
        options: [
            "page",
            "include",
            "taglib",
            "directive"
        ],
        correct: "c"
    },
    {
        question: "A JSP scriptlet tag is defined using:",
        options: [
            "<%! ... %>",
            "<%= ... %>",
            "<% ... %>",
            "<%@ ... %>"
        ],
        correct: "c"
    },
    {
        question: "Java code written inside a scriptlet tag is placed inside the _jspService() method of the translated servlet.",
        options: [
            "True",
            "False"
        ],
        correct: "a"
    },
    {
        question: "A JSP expression tag is defined using:",
        options: [
            "<%! ... %>",
            "<%= ... %>",
            "<% ... %>",
            "<%@ ... %>"
        ],
        correct: "b"
    },
    {
        question: "The code inside a JSP expression tag is:",
        options: [
            "Used to declare variables and methods.",
            "Used to write Java code.",
            "Evaluated and the result is sent to the output stream.",
            "Used to define directives."
        ],
        correct: "c"
    },
    {
        question: "A JSP declaration tag is defined using:",
        options: [
            "<%! ... %>",
            "<%= ... %>",
            "<% ... %>",
            "<%@ ... %>"
        ],
        correct: "a"
    },
    {
        question: "Code written inside a declaration tag is placed:",
        options: [
            "Inside the _jspService() method.",
            "Outside the service method of the translated servlet class.",
            "In a separate Java file.",
            "In the web.xml file."
        ],
        correct: "b"
    },
    {
        question: "Which JSP action tag is used to forward the request to another resource?",
        options: [
            "jsp:forward",
            "jsp:include",
            "jsp:useBean",
            "jsp:param"
        ],
        correct: "a"
    },
    {
        question: "Which JSP action tag is used to include another resource at runtime?",
        options: [
            "jsp:forward",
            "jsp:include",
            "jsp:useBean",
            "jsp:param"
        ],
        correct: "b"
    },
    {
        question: "The jsp:param tag is often used within which other two action tags to pass parameters?",
        options: [
            "jsp:useBean and jsp:setProperty",
            "jsp:forward and jsp:include",
            "jsp:plugin and jsp:getProperty",
            "jsp:declaration and jsp:scriptlet"
        ],
        correct: "b"
    },
    {
        question: "Which JSP action tag is used to locate or instantiate a JavaBean object?",
        options: [
            "jsp:forward",
            "jsp:include",
            "jsp:useBean",
            "jsp:bean"
        ],
        correct: "c"
    },
    {
        question: "Which JSP action tag is used to set a property value in a JavaBean?",
        options: [
            "jsp:setProperty",
            "jsp:getProperty",
            "jsp:useProperty",
            "jsp:assignProperty"
        ],
        correct: "a"
    },
    {
        question: "Which JSP action tag is used to output (print) a property value from a JavaBean?",
        options: [
            "jsp:setProperty",
            "jsp:getProperty",
            "jsp:useProperty",
            "jsp:outputProperty"
        ],
        correct: "b"
    },
    {
        question: "In jsp:useBean, which scope makes the bean available for the entire application?",
        options: [
            "page",
            "request",
            "session",
            "application"
        ],
        correct: "d"
    },
    {
        question: "Which of the following is NOT a JSP implicit object?",
        options: [
            "request",
            "response",
            "session",
            "bean"
        ],
        correct: "d"
    },
    {
        question: "The out implicit object is of type:",
        options: [
            "HttpServletResponse",
            "JspWriter",
            "PrintWriter",
            "ServletOutputStream"
        ],
        correct: "b"
    },
    {
        question: "The request implicit object is of type:",
        options: [
            "HttpServletRequest",
            "ServletRequest",
            "HttpServletResponse",
            "ServletResponse"
        ],
        correct: "a"
    },
    {
        question: "The response implicit object is of type:",
        options: [
            "HttpServletRequest",
            "ServletRequest",
            "HttpServletResponse",
            "ServletResponse"
        ],
        correct: "c"
    },
    {
        question: "The session implicit object is of type:",
        options: [
            "HttpSession",
            "ServletContext",
            "HttpServletRequest",
            "PageContext"
        ],
        correct: "a"
    },
    {
        question: "The application implicit object is of type:",
        options: [
            "HttpSession",
            "ServletContext",
            "HttpServletRequest",
            "PageContext"
        ],
        correct: "b"
    },
    {
        question: "The exception implicit object is available only in:",
        options: [
            "All JSP pages.",
            "JSP pages that are set as error pages using the isErrorPage='true' directive.",
            "JSP pages that have a scriptlet.",
            "JSP pages that use a JavaBean."
        ],
        correct: "b"
    },
    {
        question: "Expression Language (EL) in JSP is primarily used to:",
        options: [
            "Write complex Java logic.",
            "Access data from JavaBeans, maps, lists, and implicit objects in a simplified way.",
            "Define custom tags.",
            "Create SQL queries."
        ],
        correct: "b"
    },
    {
        question: "The syntax for an EL expression is:",
        options: [
            "<% expression %>",
            "<%= expression %>",
            "${expression}",
            "{{expression}}"
        ],
        correct: "c"
    },
    {
        question: "Which EL implicit object is used to access a request parameter?",
        options: [
            "param",
            "requestScope",
            "sessionScope",
            "pageScope"
        ],
        correct: "a"
    },
    {
        question: "To access the value of a request parameter named 'username' using EL, you would use:",
        options: [
            "${request.username}",
            "${param.username}",
            "${requestScope.username}",
            "${parameter.username}"
        ],
        correct: "b"
    },
    {
        question: "Which EL implicit object is used to access an attribute stored in the session scope?",
        options: [
            "param",
            "requestScope",
            "sessionScope",
            "applicationScope"
        ],
        correct: "c"
    },
    {
        question: "JSTL stands for:",
        options: [
            "Java Standard Tag Library",
            "Java Server Tag Logic",
            "JSP Standard Tag Library",
            "JSP Servlet Tag List"
        ],
        correct: "c"
    },
    {
        question: "The main advantage of JSTL is:",
        options: [
            "It makes JSP pages run faster.",
            "It eliminates the need for Java code (scriptlets) in JSP pages.",
            "It replaces the need for Servlets.",
            "It automatically connects to the database."
        ],
        correct: "b"
    },
    {
        question: "Which JSTL core tag is used for conditional processing (like an if statement)?",
        options: [
            "<c:if>",
            "<c:forEach>",
            "<c:choose>",
            "<c:set>"
        ],
        correct: "a"
    },
    {
        question: "Which JSTL core tag is used for iteration (like a for loop)?",
        options: [
            "<c:if>",
            "<c:forEach>",
            "<c:choose>",
            "<c:set>"
        ],
        correct: "b"
    },
    {
        question: "Which set of JSTL core tags is used for mutual exclusive conditional operations (like a switch statement)?",
        options: [
            "<c:if>",
            "<c:forEach>",
            "<c:choose>, <c:when>, <c:otherwise>",
            "<c:set>, <c:out>"
        ],
        correct: "c"
    },
    {
        question: "Which JSTL core tag is used to set the value of a variable in a specified scope?",
        options: [
            "<c:if>",
            "<c:forEach>",
            "<c:set>",
            "<c:out>"
        ],
        correct: "c"
    },
    {
        question: "Which JSTL core tag is used to output the value of an expression?",
        options: [
            "<c:if>",
            "<c:forEach>",
            "<c:set>",
            "<c:out>"
        ],
        correct: "d"
    },
    {
        question: "Which JSTL core tag is used for redirecting a response to a new URL?",
        options: [
            "<c:redirect>",
            "<c:url>",
            "<c:param>",
            "<c:import>"
        ],
        correct: "a"
    },
    {
        question: "The JSTL SQL tag library is used to:",
        options: [
            "Perform database operations directly from the JSP page.",
            "Style the JSP page.",
            "Handle internationalization.",
            "Perform string manipulations."
        ],
        correct: "a"
    },
    {
        question: "The JSTL function tag library is primarily used for:",
        options: [
            "Database access.",
            "String manipulation.",
            "XML parsing.",
            "Formatting dates and numbers."
        ],
        correct: "b"
    },
    {
        question: "Which JSTL function is used to find the length of a string or collection?",
        options: [
            "fn:length()",
            "fn:contains()",
            "fn:substring()",
            "fn:toLowerCase()"
        ],
        correct: "a"
    },
    {
        question: "Custom tags in JSP are used to:",
        options: [
            "Define new HTML tags.",
            "Encapsulate reusable functionality and separate business logic from the JSP page.",
            "Make JSP pages more complex.",
            "Replace JSTL."
        ],
        correct: "b"
    },
    {
        question: "Which directive is used to declare a custom tag library in a JSP page?",
        options: [
            "<%@ page ... %>",
            "<%@ include ... %>",
            "<%@ taglib ... %>",
            "<%@ directive ... %>"
        ],
        correct: "c"
    },
    {
        question: "The file that describes the custom tags in a tag library is called the:",
        options: [
            "Web Deployment Descriptor (web.xml)",
            "Tag Library Descriptor (TLD file)",
            "JavaBean Class",
            "Servlet Class"
        ],
        correct: "b"
    },
    {
        question: "In a custom tag, the method that is called when the tag is encountered is:",
        options: [
            "doStartTag()",
            "doTag()",
            "processTag()",
            "runTag()"
        ],
        correct: "a"
    }
];