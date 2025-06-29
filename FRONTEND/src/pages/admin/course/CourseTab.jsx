import React, { useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import RichTextEditor from '@/components/RichTextEditor';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem, SelectLabel } from '@/components/ui/select';
import { Loader, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEditCourseMutation, useGetCourseByIdQuery, usePublishCourseMutation } from '../../../features/api/courseApi';
import { toast } from 'sonner';
import { useParams } from 'react-router-dom';

const CourseTab = () => {

    const [input, setInput] = React.useState({
        courseTitle: '',
        subTitle: '',
        description: '',
        category: '',
        courseLevel: '',
        coursePrice: '',
        courseThumbnail: ''
    });

    const params = useParams();
    const courseId = params.courseId;

    const { data: courseByIdData, isLoading: isCourseByIdLoading, refetch } = useGetCourseByIdQuery(courseId, {refetchOnMountOrArgChange: true});

    const [publishCourse, {data: isPublishData, isSuccess: isPublishSuccess, isLoading: isPublishLoading}] = usePublishCourseMutation();

    useEffect(() => {
        if (courseByIdData?.course) {
            const course = courseByIdData?.course;
            setInput({
                courseTitle: course.courseTitle,
                subTitle: course.subTitle,
                description: course.description,
                category: course.category,
                courseLevel: course.courseLevel,
                coursePrice: course.coursePrice,
                courseThumbnail: "",
            });
        }
    }, [courseByIdData]);

    const [previewThumbnail, setPreviewThumbnail] = React.useState("");

    const [editCourse, { data, isLoading, isSuccess, error }] = useEditCourseMutation();


    const changeEventHandler = (e) => {
        const { name, value } = e.target;
        setInput({ ...input, [name]: value });
    }

    const selectCategory = (value) => {
        setInput({ ...input, category: value });
    }

    const selectCourseLevel = (value) => {
        setInput({ ...input, courseLevel: value });
    }

    const selectThumbnail = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setInput({ ...input, courseThumbnail: file });
            const fileReader = new FileReader();
            fileReader.onloadend = () => setPreviewThumbnail(fileReader.result);
            fileReader.readAsDataURL(file);
        }
    };

    const updateCourseHandler = async () => {
        const formData = new FormData();
        formData.append("courseTitle", input.courseTitle);
        formData.append("subTitle", input.subTitle);
        formData.append("description", input.description);
        formData.append("category", input.category);
        formData.append("courseLevel", input.courseLevel);
        formData.append("coursePrice", input.coursePrice);
        formData.append("courseThumbnail", input.courseThumbnail);

        await editCourse({ formData, courseId });
    };

    const publishStatusHandler = async (action) => {
        try {
            const response = await publishCourse({courseId, query:action});

            if(response.data){
                refetch();
                toast.success(response.data.message);
            }

        } catch (error) {
            toast.error("Failed to publish or unpublish course")
        }
    }

    useEffect(() => {
        if (isSuccess) {
            toast.success(data.message || "Course updated successfully");
        }
        if (error) {
            toast.error(error.data.message || "Failed to update course");
        }
    }, [isSuccess, error]);

     const navigate = useNavigate();

    if(isCourseByIdLoading) return <Loader2 className='h-4 w-4 animate-spin' />

    // const isLoading = false;
    return (
        <Card>
            <CardHeader className='flex flex-row justify-between'>
                <div>
                    <CardTitle>Basic Course Information</CardTitle>
                    <CardDescription>
                        Make changes to your courses here. Click save when you're done.
                    </CardDescription>
                </div>
                <div className='space-x-2'>
                    <Button disabled={courseByIdData?.course.lectures.length === 0} variant="outline" onClick={() => publishStatusHandler(courseByIdData?.course.isPublished ? "false" : "true")}>
                        {courseByIdData?.course.isPublished ? "Unpublish" : "Publish"}
                    </Button>
                    <Button>Remove Course</Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className='space-y-4 mt-5'>
                    <div className='space-y-2'>
                        <Label>Course Title</Label>
                        <Input type="text" name="courseTitle" value={input.courseTitle} onChange={changeEventHandler} placeholder="Ex. Fullstack Developer" />
                    </div>
                    <div className='space-y-2'>
                        <Label>Subtitle</Label>
                        <Input type="text" name="subTitle" value={input.subTitle} onChange={changeEventHandler} placeholder="Ex. Become a Fullstack Developer from zero to hero in 2 months" />
                    </div>
                    <div className='space-y-2'>
                        <Label>Description</Label>
                        <RichTextEditor input={input} setInput={setInput} />
                    </div>
                </div>
                <div className='flex items-center gap-5 mt-5'>
                    <div className='space-y-2'>
                        <Label>Category</Label>
                        <Select onValueChange={selectCategory} value={input.category}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Category</SelectLabel>
                                    <SelectItem value="Next JS">Next JS</SelectItem>
                                    <SelectItem value="Data Science">Data Science</SelectItem>
                                    <SelectItem value="Frontend Development">
                                        Frontend Development
                                    </SelectItem>
                                    <SelectItem value="Fullstack Development">
                                        Fullstack Development
                                    </SelectItem>
                                    <SelectItem value="MERN Stack Development">
                                        MERN Stack Development
                                    </SelectItem>
                                    <SelectItem value="Javascript">Javascript</SelectItem>
                                    <SelectItem value="Python">Python</SelectItem>
                                    <SelectItem value="Docker">Docker</SelectItem>
                                    <SelectItem value="MongoDB">MongoDB</SelectItem>
                                    <SelectItem value="HTML">HTML</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className='space-y-2'>
                        <Label>Course Level</Label>
                        <Select onValueChange={selectCourseLevel} value={input.courseLevel}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select a course level" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Course Level</SelectLabel>
                                    <SelectItem value="Beginner">Beginner</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="Advanced">Advanced</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className='space-y-2'>
                        <Label>Price in (INR)</Label>
                        <Input className='w-fit' type="number" name="coursePrice" value={input.coursePrice} onChange={changeEventHandler} placeholder="Ex. 5000" />
                    </div>
                </div>
                <div className='space-y-2 mt-5'>
                    <Label>Course Thumbnail</Label>
                    <Input className='w-fit' onChange={selectThumbnail} type="file" accept="image/*" />
                    {
                        previewThumbnail && (
                            <img src={previewThumbnail} alt="Course Thumbnail" className='w-64 my-2' />
                        )
                    }
                </div>
                <div className='space-x-3 mt-5'>
                    <Button onClick={() => navigate("/admin/course")} variant="outline">Cancel</Button>
                    <Button disabled={isLoading} onClick={updateCourseHandler}>
                        {isLoading ? (
                            <>
                                <Loader2 className='animate-spin h-4 w-4 mr-2'></Loader2>
                                Please wait
                            </>
                        ) : "Save"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default CourseTab