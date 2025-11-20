import { useState } from "react";

const UploadTypeButton = ({ label, value, active, onClick, description }) => {
  return (
    <button
      type="button"
      onClick={() => onClick(value)}
      className={`text-left w-full md:w-auto px-4 py-3 rounded-2xl border text-sm md:text-base transition-all duration-200
      ${
        active
          ? "border-sky-400 bg-sky-500/10 text-sky-200 shadow-[0_0_25px_rgba(56,189,248,0.45)]"
          : "border-slate-700 bg-slate-900/60 text-slate-200 hover:border-sky-500/70 hover:bg-slate-900 hover:shadow-lg hover:shadow-sky-500/25"
      }`}
    >
      <div className="font-semibold mb-0.5">{label}</div>
      <div className="text-[11px] text-slate-400 max-w-xs">{description}</div>
    </button>
  );
};

const Home = () => {
  const [uploadType, setUploadType] = useState("projectFiles");

  const handleFileSubmit = (e) => {
    e.preventDefault();
    const files = e.target.files?.files;
    console.log("File upload submit:", uploadType, files);
    alert("This is just UI. Backend can handle file upload here.");
  };

  const handleLinkSubmit = (e) => {
    e.preventDefault();
    const link = e.target.link.value;
    console.log("Link submitted:", link);
    alert("This is just UI. Backend can handle link ingestion here.");
    e.target.reset();
  };

  const renderUploadForm = () => {
    if (uploadType === "projectFiles") {
      return (
        <form
          onSubmit={handleFileSubmit}
          className="space-y-4 animate-fade-in-up"
        >
          <div className="border border-dashed border-sky-400/60 rounded-2xl bg-slate-900/60 px-6 py-8 flex flex-col items-center justify-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-sky-500/15 border border-sky-400/70 flex items-center justify-center text-2xl">
              📁
            </div>
            <div className="text-center">
              <p className="text-sm md:text-base font-semibold text-slate-50">
                Upload project files
              </p>
              <p className="text-xs text-slate-400 max-w-sm">
                PDFs, docs, and code archives related to your project. These
                will be indexed for AI chat.
              </p>
            </div>
            <label className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer">
              <span>Select files</span>
              <input
                className="hidden"
                type="file"
                name="files"
                multiple
                accept=".pdf,.doc,.docx,.txt,.md,.zip"
              />
            </label>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium bg-sky-500 text-slate-950 hover:bg-sky-400 transition-all duration-200 shadow-lg shadow-sky-500/30"
          >
            Upload & process
          </button>
        </form>
      );
    }

    if (uploadType === "teamDocs") {
      return (
        <form
          onSubmit={handleFileSubmit}
          className="space-y-4 animate-fade-in-up"
        >
          <div className="border border-dashed border-emerald-400/60 rounded-2xl bg-slate-900/60 px-6 py-8 flex flex-col items-center justify-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/70 flex items-center justify-center text-2xl">
              📚
            </div>
            <div className="text-center">
              <p className="text-sm md:text-base font-semibold text-slate-50">
                Upload team documentation
              </p>
              <p className="text-xs text-slate-400 max-w-sm">
                Handbooks, meeting notes, design docs. Perfect for knowledge
                base style Q&A.
              </p>
            </div>
            <label className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer">
              <span>Select documents</span>
              <input
                className="hidden"
                type="file"
                name="files"
                multiple
                accept=".pdf,.doc,.docx,.txt,.md"
              />
            </label>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all duration-200 shadow-lg shadow-emerald-500/30"
          >
            Upload & sync
          </button>
        </form>
      );
    }

    // link type
    return (
      <form
        onSubmit={handleLinkSubmit}
        className="space-y-4 animate-fade-in-up"
      >
        <div className="border border-slate-700 rounded-2xl bg-slate-900/80 px-6 py-6 flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-2xl bg-violet-500/20 border border-violet-400/70 flex items-center justify-center text-xl">
              🔗
            </div>
            <div>
              <p className="text-sm md:text-base font-semibold text-slate-50">
                Add a web link
              </p>
              <p className="text-xs text-slate-400 max-w-md">
                Paste a public URL (docs, Notion pages, wikis, etc.). Your
                backend can crawl, fetch, and index the content.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="link"
              className="text-xs font-medium text-slate-300"
            >
              URL
            </label>
            <input
              id="link"
              name="link"
              type="url"
              required
              placeholder="https://example.com/docs/your-page"
              className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full md:w-auto inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium bg-violet-500 text-slate-950 hover:bg-violet-400 transition-all duration-200 shadow-lg shadow-violet-500/30"
        >
          Submit link
        </button>
      </form>
    );
  };

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-400/80 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/30">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
          ANY HEADING
        </p>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-50">
            Upload sources for your{" "}
            <span className="text-sky-400">Team AI Chat</span>
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl">
            Choose how you want to feed your project and team knowledge into the
            AI. You can start with local files, documentation, or just a link.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          1. Choose upload type
        </p>
        <div className="flex flex-col md:flex-row gap-3 md:gap-4">
          <UploadTypeButton
            label="Project files"
            value="projectFiles"
            active={uploadType === "projectFiles"}
            onClick={setUploadType}
            description="Upload core project assets like specs, code archives, and technical docs."
          />
          <UploadTypeButton
            label="Team docs"
            value="teamDocs"
            active={uploadType === "teamDocs"}
            onClick={setUploadType}
            description="Share internal documentation, meeting notes, and process docs."
          />
          <UploadTypeButton
            label="Web link"
            value="link"
            active={uploadType === "link"}
            onClick={setUploadType}
            description="Connect external documentation or knowledge sources via URL."
          />
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          2. Provide your input
        </p>
        {renderUploadForm()}
      </section>
    </div>
  );
};

export default Home;
