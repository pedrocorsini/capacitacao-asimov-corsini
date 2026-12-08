const stack: [label: string, icon: string][] = [
  ["JAVA", "java"],
  ["SPRING BOOT", "spring"],
  ["C", "c"],
  ["C++", "cplusplus"],
  ["PYTHON", "python"],
  ["TYPESCRIPT", "typescript"],
  ["HTML", "html5"],
  ["CSS", "css3"],
  ["POSTGRESQL", "postgresql"],
  ["DOCKER", "docker"],
  ["OPENCV", "opencv"],
  ["LINUX", "linux"],
  ["VERILOG", "verilog"],
  ["FPGA", "fpga"],
];

const list = (copy = false) => `
  <ul ${copy ? 'aria-hidden="true"' : ""} class="flex shrink-0 items-center gap-10 pr-10 font-mono text-xs tracking-[0.16em] text-muted ${copy ? "motion-reduce:hidden" : ""}">
    ${stack
      .map(
        ([label, icon]) => `
      <li class="flex items-center gap-2">
        <span class="size-5 bg-current" style="mask: url(/icons/${icon}.svg) center / contain no-repeat; -webkit-mask: url(/icons/${icon}.svg) center / contain no-repeat"></span>${label}
      </li>`,
      )
      .join("")}
  </ul>`;

const track = document.querySelector("[data-marquee-track]");
if (track) track.innerHTML = list() + list(true);