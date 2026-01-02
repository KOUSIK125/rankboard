const SUPABASE_URL = "https://dykkwdafboodvqetptfz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9NIbcSm_QreqQjhE7lJWkg_GfP_wnsW";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

// Fetch students
async function loadStudents() {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("percentage", { ascending: false });

  if (error) {
    alert(error.message);
    return;
  }

  table.innerHTML = "";
  data.forEach(student => {
    const row = `
      <tr>
        <td>${student.registernumber}</td>
        <td>${student.department}</td>
        <td>${student.year}</td>
        <td>${student.percentage}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

// Insert student
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const student = {
    registernumber: document.getElementById("registerNumber").value,
    department: document.getElementById("department").value,
    year: Number(document.getElementById("year").value),
    percentage: Number(document.getElementById("percentage").value),
  };

  const { error } = await supabase
    .from("students")
    .insert([student]);

  if (error) {
    alert(error.message);
  } else {
    form.reset();
    loadStudents();
  }
});

// Load on start
loadStudents();
