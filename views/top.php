<div class="sticky top-0 z-50 topcolor opacity-90 p-3 shadow-lg">
<nav class="relative dark:after:pointer-events-none dark:after:absolute dark:after:inset-x-0 dark:after:bottom-0 dark:after:h-px dark:after:bg-white/10">
  <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
    <div class="relative flex h-16 items-center justify-between">
      <div class="absolute inset-y-0 left-0 flex items-center sm:hidden">
        <!-- Mobile menu button-->
        <button type="button" command="--toggle" commandfor="mobile-menu" class="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
          <span class="absolute -inset-0.5"></span>
          <span class="sr-only">Open main menu</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6 in-aria-expanded:hidden">
            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6 not-in-aria-expanded:hidden">
            <path d="M6 18 18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
      <div class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
        <div class="flex shrink-0 items-center">
          <a href="index.php" style="text-decoration: none; color: inherit;"> <h1 class="text-2xl font-bold tracking-widest mb-0">The StarPirate</h1></a>
        </div>
        <div class="hidden sm:ml-6 sm:block">
          <div class="flex space-x-4">
            <!-- Current: "bg-gray-900 dark:bg-gray-950/50 text-white", Default: "text-gray-300 hover:bg-white/5 hover:text-white" -->
            <a href="aboutus.php" aria-current="page" class="block rounded-md px-3 py-2 font-medium hover:bg-white/5 hover:text-white">Rólunk</a>
            <a href="register.php" class="block rounded-md px-3 py-2  font-medium hover:bg-white/5 hover:text-white">Regisztráció</a>
            <a href="privacy.php" class="block rounded-md px-3 py-2  font-medium hover:bg-white/5 hover:text-white">Adatvédelem</a>
          </div>
        </div>
      </div>

    </div>
  </div>

  <el-disclosure id="mobile-menu" hidden class="block sm:hidden">
    <div class="space-y-1 px-2 pt-2 pb-3">
      <!-- Current: "bg-gray-900 dark:bg-gray-950/50 text-white", Default: "text-gray-300 hover:bg-white/5 hover:text-white" -->
      <a href="aboutus.php" aria-current="page" class="block rounded-md px-3 py-2  font-medium text-white hover:bg-white/5 hover:text-white">Rólunk</a>
      <a href="https://www.pievstudio.hu/" class="block rounded-md px-3 py-2  font-medium text-gray-300 hover:bg-white/5 hover:text-white">Műhely</a>
      <a href="privacy.php" class="block rounded-md px-3 py-2  font-medium text-gray-300 hover:bg-white/5 hover:text-white">Adatvédelem</a>
      
    </div>
  </el-disclosure>
</nav>

</div>