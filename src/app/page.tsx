"use client";

import { useState, useCallback, useEffect } from "react";
import ProjectGrid from "@/components/dashboard/ProjectGrid";
import AddProjectModal from "@/components/dashboard/AddProjectModal";
import UserNameInput from "@/components/ui/UserNameInput";
import ProjectIframe from "@/components/project/ProjectIframe";
import ProjectInfo from "@/components/project/ProjectInfo";
import LikeButton from "@/components/project/LikeButton";
import EditProjectModal from "@/components/project/EditProjectModal";
import CommentSection from "@/components/comments/CommentSection";
import { useUser } from "@/context/UserContext";
import { getProject, incrementViewCount, type Project } from "@/lib/storage";
import { REPO_METADATA } from "@/lib/repoMetadata";
import { AdSlot } from "@/components/ads/Ads";

export default function DashboardPage() {
  const { userName } = useUser();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showEdit, setShowEdit] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => { document.documentElement.dataset.theme = darkMode ? "dark" : "light"; }, [darkMode]);
  const isOwner = selectedProject?.createdBy === userName;

  const handleSelectProject = useCallback(async (id: string) => {
    await incrementViewCount(id);
    const project = await getProject(id);
    if (project) setSelectedProject(project);
  }, []);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("project");
    if (id) void handleSelectProject(id);
  }, [handleSelectProject]);

  const handleBack = () => {
    window.location.assign(window.location.pathname);
  };

  const refreshProject = async () => {
    if (selectedProject) {
      const updated = await getProject(selectedProject.id);
      if (updated) setSelectedProject(updated);
    }
  };

  // Detail View
  if (selectedProject) {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="px-4 sm:px-6">
            <div className="flex items-center justify-between h-14">
              <div className="flex items-center gap-3">
                <a href="?" aria-label="포트폴리오로 돌아가기" className="text-gray-400 hover:text-gray-600 transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </a>
                <h1 className="text-lg font-bold text-gray-900 truncate">{REPO_METADATA[selectedProject.repositoryName || selectedProject.name]?.title || selectedProject.title || selectedProject.name}</h1>
              </div>
              <div className="flex items-center gap-2">
                {selectedProject.testUrl && (
                  <a href={selectedProject.testUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    새 탭
                  </a>
                )}
                {isOwner && (
                  <button onClick={() => setShowEdit(true)} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    수정
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          <div className="flex-1 p-4 min-h-[400px] lg:min-h-0">
            <ProjectIframe testUrl={selectedProject.testUrl} status={selectedProject.status} />
          </div>
          <div className="w-full lg:w-[400px] bg-white border-t lg:border-t-0 lg:border-l border-gray-200 overflow-y-auto">
            <div className="p-5 space-y-5">
              <ProjectInfo project={selectedProject} />
              <div className="flex items-center gap-3">
                <LikeButton projectId={selectedProject.id} initialCount={selectedProject.likeCount} />
              </div>
              <hr className="border-gray-100" />
              <CommentSection projectId={selectedProject.id} />
              <AdSlot placement="detail" />
            </div>
          </div>
        </div>

        {isOwner && (
          <EditProjectModal
            project={selectedProject}
            open={showEdit}
            onClose={() => setShowEdit(false)}
            onUpdated={() => {
              refreshProject();
              window.dispatchEvent(new Event("project-updated"));
            }}
            onDeleted={handleBack}
          />
        )}
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="min-h-screen">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <a href="?" className="text-lg font-bold text-gray-900 tracking-widest">BON<span className="text-indigo-500">.</span></a>
              <span className="text-xs text-gray-400 hidden sm:inline">INDEPENDENT CREATOR</span>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setDarkMode(!darkMode)} className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${darkMode ? "border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10" : "border-slate-300 text-slate-700 hover:bg-slate-100"}`}>{darkMode ? "☀ 라이트" : "◐ 다크"}</button>
              <button onClick={() => setShowAddModal(true)} className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                새 프로젝트
              </button>
              <UserNameInput />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="portfolio-hero">
          <p className="text-xs font-semibold tracking-[.25em] text-indigo-500 mb-6">GAMES / INTERACTIVE / WEB</p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.15]">상상을 만들고,<br /><span className="text-indigo-500">직접 플레이하다.</span></h1>
          <p className="max-w-xl mt-7 text-base sm:text-lg text-gray-500 leading-relaxed">게임과 이야기, 작은 실험을 웹으로 만듭니다.<br />직접 만든 세계와 도구들을 여기에서 만나보세요.</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="#projects" className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white">프로젝트 둘러보기 ↓</a>
            <a href="https://github.com/kkaengEminE" target="_blank" rel="noopener noreferrer" className="rounded-full border border-gray-200 px-6 py-3 text-sm text-gray-600">GitHub ↗</a>
          </div>
        </section>
        <section id="projects" className="scroll-mt-24">
        <div className="mb-8 border-t border-gray-200 pt-10"><p className="text-xs tracking-widest text-gray-400 mb-2">SELECTED WORK & EXPLORATIONS</p><h2 className="text-2xl font-bold text-gray-900">프로젝트 아카이브</h2><p className="text-sm text-gray-500 mt-3">공개 프로젝트를 먼저 만나보세요. 제작 중인 작업은 개발 중 탭에 모았습니다.</p></div>
        <ProjectGrid />
        </section>
        <AdSlot placement="banner" />
        <footer className="mt-16 border-t border-gray-200 py-8 flex flex-wrap justify-between gap-3 text-xs text-gray-400"><span>BON · Games, experiments & ideas.</span><a href="https://github.com/kkaengEminE">Made by kkaengEminE ↗</a></footer>
      </main>

      <AddProjectModal open={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  );
}
