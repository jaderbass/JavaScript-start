document.addEventListener("DOMContentLoaded", _ => {
  const edit = document.querySelector("#edit");
  const clear = document.querySelector("#clear");
  const todoList = document.querySelector("#todoList");

  function toggleEditContent() {
    if( todoList.getAttribute("contenteditable") === "false" ) {
      todoList.setAttribute("contenteditable", "true");
      edit.innerHTML = "Speichern";
      todoList.focus();
    } else {
      todoList.setAttribute("contenteditable", "false");
      edit.innerHTML = "Bearbeiten";
      saveContents();
    }
  }

  function saveContents() {
    localStorage["todoList"] = todoList.innerHTML;
    // Alternative zu localStorage.setItem("todoList", todoList.innerHTML);
  }

  function restoreContents() {
    const myTodoList = localStorage["todoList"];
    if( myTodoList !== undefined ) {
      todoList.innerHTML = myTodoList;
    }
  }

  function resetContent() {
    localStorage.clear();
    window.location.reload();
  }

  restoreContents();

  edit.addEventListener( "click", toggleEditContent );
  clear.addEventListener( "click", resetContent );
});
