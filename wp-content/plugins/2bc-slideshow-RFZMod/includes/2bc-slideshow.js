
	
	//Start Slideshow Controller script
	
	//Existence Check
	if(document.getElementsByClassName('twobc_slideshow_container')[0]) {
		
		//Function definitions
		function discovery() {
			topContainer = document.getElementsByClassName('twobc_slideshow_container');
			slideCounters = [];
			any_thumbs = [];
			auto_rotate = [];
			for(a=0;a<topContainer.length;a++) {
				parseClasses = topContainer[a].className.split(' ');
				auto_rotate.push([false,0,0,false]);
				any_thumbs.push(false);				
				for(f=0;f<parseClasses.length;f++) {
					if(parseClasses[f].indexOf('slideshow_auto_rotate') >= 0) {
						if(parseClasses[f].split('_').length > 3) {
							interV = parseInt(parseClasses[f].split('_')[3]);
						} else {
							interV = 500;
						}
						if(parseClasses[f].split('_').length > 4) {
							if(parseClasses[f].split('_')[4] == 'true') {
								auto_rotate[a][3] = true;
							} else {
								auto_rotate[a][3] = false;
							}
						} else {
							auto_rotate[a][3] = true;
						}
						auto_rotate[a][0] = true;
						auto_rotate[a][1] = interV;
					}					
				}
				
				//Injecting Position indicator
				posIn = document.createElement('div');
				posIn.className = 'twobc_position_indicator';
				posIn.id = a+'_posIn';
				
				slideCounters.push([a,0,topContainer[a].getElementsByClassName('twobc_slide_container').length]);
				Rarrow = topContainer[a].getElementsByClassName('right_ss_arrow')[0];
				Larrow = topContainer[a].getElementsByClassName('left_ss_arrow')[0];
				Rarrow.id = a+'_ra';
				Larrow.id = a+'_la';
				hw_dims1 = topContainer[a].className.split(' ');								
				for(e=0;e<hw_dims1.length;e++) {
					if(hw_dims1[e].indexOf('dims') >= 0) {
						hw_temp1 = [parseInt(hw_dims1[e].split('_')[1]),parseInt(hw_dims1[e].split('_')[2])];
					}				
				}
				//Defining Height of slide containers
				slide_holder = topContainer[a].getElementsByClassName('twobc_slide_container');
				for(g=0;g<slide_holder.length;g++) {
					slide_holder[g].style.width = hw_temp1[0]+'px';
					slide_holder[g].style.height = hw_temp1[1]+'px';
					perSlide = document.createElement('div');
					perSlide.className = 'indicator';
					perSlide.id = a+'_'+g+'_indi';
					perSlide.onclick = function() { 
							indicator_nav(this.id);
						};
					posIn.appendChild(perSlide);
				}
				Rarrow.style.top = ((hw_temp1[1]/2)-16)+'px';
				Larrow.style.top = ((hw_temp1[1]/2)-16)+'px';
				Rarrow.onclick = function() { moveSlide(this.id,'next','button'); }
				Larrow.onclick = function() { moveSlide(this.id,'prev','button'); }			
				//adjustSlidesHeight(topContainer[a]);
				
				topContainer[a].appendChild(posIn);
				
				//Thumbs Existence Check			
				if(topContainer[a].getElementsByClassName('twobc_thumb_wrapper')[0]) {
					
					//Second-Level Functions
					 //End of Second-Level Functions
					
					//Second-Level Operations
					any_thumbs[a] = true;					
					//hw_dims = topContainer[a].getElementsByClassName('twobc_thumb_wrapper')[0].className.split(' ')[1];
					//hw_temp = [parseInt(hw_dims.split('_')[1]),parseInt(hw_dims.split('_')[2])];					
					topContainer[a].getElementsByClassName('twobc_thumb_wrapper')[0].style.width = (hw_temp1[0]+85) + 'px';
					topContainer[a].style.height = (hw_temp1[1]+95)+'px';
					ss_thumbs = topContainer[a].getElementsByClassName('twobc_thumb_container')[0].getElementsByTagName('img');
					for(b=0;b<ss_thumbs.length;b++) {
						ss_thumbs[b].id = a+'_'+b+'_thumb';
						ss_thumbs[b].onclick = function() { 
							thumb_nav(this.id);
						};
						if(b==slideCounters[a][1]) {
							ss_thumbs[b].className = 'this_thumb_show';
							center_thumb(topContainer[a].getElementsByClassName('twobc_thumb_container')[0],slideCounters[a][1]);
						}
					} //End of Second-Level Operations				
				} //End of Thumb Existence Check
				moveSlide(a+'_start','next','auto');		
			} //End of Top-Level Operations			
		}
		function auto_rotater() {
			kill_switch = 0;
			for(g=0;g<auto_rotate.length;g++) {
				if(auto_rotate[g][0] == true) {
					auto_rotate[g][2] += 1;
					if(auto_rotate[g][2] > auto_rotate[g][1]) {
						moveSlide(g+'_nav','next','auto');
						auto_rotate[g][2] = 0;
					}
				} else {
					kill_switch += 1;
				}
			}
			if(kill_switch == auto_rotate.length) {
				clearInterval(rotater_loop);
			}			
		}
		function adjustSlidesHeight(obj2) {
			for(e=0;e<obj2.getElementsByClassName('twobc_slide_container').length;e++) {
				obj2.getElementsByClassName('twobc_slide_container')[e].style.height = obj2.clientHeight+'px';
			}
		}
		function moveSlide(thisid,dir,path) {
			parsed = parseInt(thisid.split('_')[0]);
			start_or_not = thisid.split('_')[1];
			if(path == 'button') {
				if(auto_rotate[parsed][3] == true) {
					auto_rotate[parsed][0] = false;
					auto_rotate[parsed][2] = 0;
				} else {
					auto_rotate[parsed][2] = 0;
				}
			}
			slides = topContainer[parsed].getElementsByClassName('twobc_slide_container');
			if(dir == 'next') {		
				if(start_or_not != 'start') {
					slideCounters[parsed][1] += 1;
					if(slideCounters[parsed][1] == slideCounters[parsed][2]) {
						slideCounters[parsed][1] = 0;				
					}
				}
				reseter = topContainer[parsed].getElementsByClassName('twobc_slide_container');
				for(c=0;c<reseter.length;c++) {
					sort_classes = reseter[c].className.split(' ');
					if(sort_classes[1]) {
						if(sort_classes[1] == 'slide_return_prev') {						
							reseter[c].className = 'twobc_slide_container slide_return_next';
						}
						if(sort_classes[1] == 'slide_return_next') {						
							reseter[c].className = 'twobc_slide_container slide_dismiss';
						}						
						if(sort_classes[1] == 'slide_show') {						
							reseter[c].className = 'twobc_slide_container';
						}
					} else {
						if(start_or_not != 'start') {
							reseter[c].className = 'twobc_slide_container slide_return_next';
						} else {
							if(c == slideCounters[parsed][1]+1) {
								reseter[c].className = 'twobc_slide_container slide_return_next';
							}
						}
					}
				}
			}
			if(dir == 'prev') {		
				slideCounters[parsed][1] -= 1;
				if(slideCounters[parsed][1] < 0) {
					slideCounters[parsed][1] = slideCounters[parsed][2] - 1;
				}
				reseter = topContainer[parsed].getElementsByClassName('twobc_slide_container');
				for(c=0;c<reseter.length;c++) {
					sort_classes = reseter[c].className.split(' ');
					if(sort_classes[1]) {
						if(sort_classes[1] == 'slide_return_prev') {						
							reseter[c].className = 'twobc_slide_container';
						}
						if(sort_classes[1] == 'slide_return_next') {						
							reseter[c].className = 'twobc_slide_container slide_return_prev';
						}
						if(sort_classes[1] == 'slide_dismiss') {						
							reseter[c].className = 'twobc_slide_container slide_return_prev';
						}
						if(sort_classes[1] == 'slide_show') {						
							reseter[c].className = 'twobc_slide_container slide_dismiss';
						}
					}
				}
			}
			if(dir == 'none') {		
				reseter = topContainer[parsed].getElementsByClassName('twobc_slide_container');
				for(c=0;c<reseter.length;c++) {
					sort_classes = reseter[c].className.split(' ');
					if(sort_classes[1]) {
						if(sort_classes[1] == 'slide_return_prev') {						
							reseter[c].className = 'twobc_slide_container';
						}
						if(sort_classes[1] == 'slide_return_next') {						
							reseter[c].className = 'twobc_slide_container slide_return_prev';
						}
						if(sort_classes[1] == 'slide_dismiss') {						
							reseter[c].className = 'twobc_slide_container slide_return_prev';
						}
						if(sort_classes[1] == 'slide_show') {						
							reseter[c].className = 'twobc_slide_container slide_dismiss';
						}
					}
				}
			}
			indi = document.getElementById(parsed+'_posIn').getElementsByClassName('indicator');
			
			for(var s=0;s<indi.length;s++) {
				if(s==slideCounters[parsed][1]) {
					indi[s].className = 'indicator current_slide';
				} else {
					indi[s].className = 'indicator';
				}	
			}
			slides[slideCounters[parsed][1]].className = 'twobc_slide_container slide_show';
			if(any_thumbs[parsed] == true) {
				thumb_follow(parsed,slideCounters[parsed][1]);
			}			
		}
		function indicator_nav(thisid3) {
			parsed_con = parseInt(thisid3.split('_')[0]);
			parsed_slide_num = parseInt(thisid3.split('_')[1]);
			slideCounters[parsed_con][1] = parsed_slide_num;
			moveSlide(parsed_con+'_nav','none','button');
						
		}
		function thumb_nav(thisid2) {
			parsed_con = parseInt(thisid2.split('_')[0]);
			parsed_thumb_num = parseInt(thisid2.split('_')[1]);
			reset_thumb_classes(parsed_con);
			topContainer[parsed_con].getElementsByClassName('twobc_thumb_container')[0].getElementsByTagName('img')[parsed_thumb_num].className = 'this_thumb_show';
			slideCounters[parsed_con][1] = parsed_thumb_num;
			moveSlide(parsed_con+'_nav','none','button');
			center_thumb(topContainer[parsed_con].getElementsByClassName('twobc_thumb_container')[0],parsed_thumb_num);
		}
		function thumb_follow(con1,thumbNum) {
			reset_thumb_classes(con1);
			topContainer[con1].getElementsByClassName('twobc_thumb_container')[0].getElementsByTagName('img')[thumbNum].className = 'this_thumb_show';
			center_thumb(topContainer[con1].getElementsByClassName('twobc_thumb_container')[0],thumbNum);
		}
		function reset_thumb_classes(whichCon) {
			runThrough = topContainer[whichCon].getElementsByClassName('twobc_thumb_container')[0].getElementsByTagName('img');
			for(d=0;d<runThrough.length;d++) {
				runThrough[d].className = '';
			}
		}
		function center_thumb(obj1,whichThumb) {
			t1 = obj1.parentNode.clientWidth - 85;
			t2 = 85;
			t3 = (t2*(whichThumb)) + (t2/2);
			obj1.style.left = ((t1/2) - t3) + 'px';
		}		
	}	
	//Slideshow Existence Check
	if(document.getElementsByClassName('twobc_slideshow_container')[0]) {	
		discovery();		
		rotater_loop = setInterval(function(){auto_rotater();},10);
	} 	
