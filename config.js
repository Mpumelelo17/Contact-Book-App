//connecting the API 

let rootPath = "https://mysite.itvarsity.org/api/ContactBook/";
let apiKey = checkApiKey();

function checkApiKey() 
{
    if (!localStorage.getItem("apiKey")) 
    {
        window.open("enter-api-key.html", "_self");
    }
    return localStorage.getItem("apiKey");
}

//functionality of web application 

//Index code 

        function fetchContacts()
        {
            fetch(rootPath + "controller/get-contacts/")
            .then
            ( 
                function (response)
                {
                    return response.json();
                }
            )
            .then
            (
                function(data)
                {
                    displayOutput(data); 
                }
            )
        }


        // Add Contact Code
        

        function submitForm(e)
        {
            e.preventDefault();

            const form = new FormData(document.querySelector('#editForm'));
            form.append('apiKey', apiKey);

            fetch(rootPath + 'controller/insert-contact/', {
                method: 'POST',
                headers: {'Accept': 'application/json, *.*' ,},
                body: form
            })

            .then(function(response)
            {
                return response.text();
            })

            .then(function(data)
            {
                if(data == "1")
                {
                    alert("Contact added.");
                    homeLink();
                }
                else
                {
                    alert(data)
                    homeLink();
                }
            })

        }

        function homeLink()
        {
            window.open("index.html", "_self");
        }

        function addContact()
        {
            window.open("add-contact.html", "_self");
        }


        //Edit Contact Code

        function editContact(id)
        {
            window.open("edit-contact.html?id=" + id, "_self");
        }

        var id = getId();

        function getId()
        {
            var url = window.location.href;
            var pos = url.search("=");
            var id = url.slice(pos + 1);
            return id;
        }

        function getContact()
        {
            fetch(rootPath + "controller/get-contacts/?id=" + id)
            .then
            (
                function(response)
                {
                    return response.json();
                }
            )
            .then
            (
                function(data)
                {
                    displayOutput(data);
                }
            )
        }

        function submitEditForm(e)
        {
            e.preventDefault();

            const form = new FormData(document.querySelector("#editForm"));
            form.append('apiKey', apiKey);
            form.append('id', id);

             fetch(rootPath + 'controller/edit-contact/', {
                method: 'POST',
                headers: {'Accept': 'application/json, *.*' ,},
                body: form
            })

            .then(function(response)
            {
                return response.text();
            })

            .then(function(data)
            {
                if(data == "1")
                {
                    alert("Contact edited.");
                    homeLink();
                }
                else
                {
                    alert(data)
                    homeLink();
                }
            })
        }

        function deleteContact()
        {
            var confirmDelete = confirm("Delete contact. Are you sure?");

            if(confirmDelete == true)
            {
                 fetch(rootPath + 'controller/delete-contact/?id=' + id)

                 .then(function(response)
                 {
                    return response.text();
                 })

                 .then(function(data)
                 {
                    if(data == "1")
                    {
                        homeLink();
                    }
                    else
                    {
                        alert(data);
                    }
                 })
            }
        }